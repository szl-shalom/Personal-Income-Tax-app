/**
 * JWT 认证中间件
 * 验证请求中的 JWT Token
 */

const jwt = require('../lib/jwt');

/**
 * 公开访问路径（不需要认证）
 */
const PUBLIC_PATHS = [
  // 精确匹配
  '/',
  '/api/auth/login',
  '/api/auth/login/phone',
  '/api/auth/login/id-card',
  '/api/auth/register',
  '/api/auth/refresh',
  // 前缀匹配（以这些路径开头的都公开）
  '/public',
  '/docs',
  '/favicon'
];

/**
 * 检查路径是否为公开路径
 * @param {string} path - 请求路径
 * @returns {boolean}
 */
function isPublicPath(path) {
  // 精确匹配
  if (PUBLIC_PATHS.includes(path)) {
    return true;
  }
  
  // 前缀匹配
  for (const publicPath of PUBLIC_PATHS) {
    if (path.startsWith(publicPath)) {
      return true;
    }
  }
  
  return false;
}

/**
 * JWT 认证中间件
 * 验证请求头中的 Authorization Token
 */
module.exports = async (ctx, next) => {
  // 公开路径跳过认证
  if (isPublicPath(ctx.path)) {
    await next();
    return;
  }

  // 只处理 API 请求
  if (!ctx.path.startsWith('/api')) {
    await next();
    return;
  }

  // 获取 Authorization 头
  const authHeader = ctx.headers.authorization;
  
  if (!authHeader) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      code: 'UNAUTHORIZED',
      message: '请先登录'
    };
    return;
  }

  // 提取 Token
  const token = jwt.extractTokenFromHeader(authHeader);
  
  if (!token) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      code: 'INVALID_TOKEN_FORMAT',
      message: 'Token 格式错误，应为: Bearer <token>'
    };
    return;
  }

  try {
    // 验证 Token
    const payload = jwt.verifyToken(token);
    
    // 检查 Token 类型（刷新令牌不能用于访问）
    if (payload.type === 'refresh') {
      ctx.status = 401;
      ctx.body = {
        success: false,
        code: 'INVALID_TOKEN_TYPE',
        message: '请使用访问令牌进行请求'
      };
      return;
    }

    // 将用户信息挂载到上下文
    ctx.state.user = payload;
    
    // 继续处理请求
    await next();
  } catch (error) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      code: error.code || 'TOKEN_INVALID',
      message: error.message || '登录已过期，请重新登录'
    };
  }
};

/**
 * 可选认证中间件
 * 有 Token 就解析，没有也不报错
 * 用于一些既支持登录用户又支持游客访问的接口
 */
module.exports.optional = async (ctx, next) => {
  const authHeader = ctx.headers.authorization;
  
  if (authHeader) {
    const token = jwt.extractTokenFromHeader(authHeader);
    if (token) {
      try {
        const payload = jwt.verifyToken(token);
        if (payload.type !== 'refresh') {
          ctx.state.user = payload;
        }
      } catch (error) {
        // 验证失败不报错，继续处理
      }
    }
  }
  
  await next();
};

/**
 * 需要特定角色的中间件工厂
 * @param {string[]} roles - 允许的角色列表
 * @returns {Function}
 */
module.exports.requireRole = (roles) => {
  return async (ctx, next) => {
    // 先执行认证
    await module.exports(ctx, async () => {});
    
    // 如果上面没有返回，说明认证通过
    const userRole = ctx.state.user?.role;
    
    if (!roles.includes(userRole)) {
      ctx.status = 403;
      ctx.body = {
        success: false,
        code: 'FORBIDDEN',
        message: '您没有权限执行此操作'
      };
      return;
    }
    
    await next();
  };
};
