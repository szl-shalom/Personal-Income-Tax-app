/**
 * 认证控制器
 * 处理登录、注册、刷新令牌等认证相关请求
 */

const userService = require('../service/user');
const { validateValue } = require('../lib/validator');
const {
  loginByPhoneSchema,
  loginByIdCardSchema,
  loginSchema,
  registerSchema,
  refreshTokenSchema,
  changePasswordSchema
} = require('../schema/auth');

/**
 * 获取客户端 IP
 * @param {Object} ctx - Koa 上下文
 * @returns {string}
 */
function getClientIp(ctx) {
  return ctx.ip ||
    ctx.request.ip ||
    ctx.request.headers['x-forwarded-for'] ||
    ctx.request.headers['x-real-ip'] ||
    'unknown';
}

/**
 * 获取日志元数据
 * @param {Object} ctx - Koa 上下文
 * @param {Object} extra - 额外信息
 * @returns {Object}
 */
function logMeta(ctx, extra = {}) {
  return {
    requestId: ctx.state && ctx.state.requestId,
    method: ctx.method,
    url: ctx.originalUrl || ctx.url,
    ...extra
  };
}

class AuthController {
  /**
   * 手机号登录
   * POST /api/auth/login/phone
   */
  async loginByPhone(ctx) {
    const { phone, password } = await validateValue(loginByPhoneSchema, ctx.request.body);

    try {
      const loginInfo = {
        ip: getClientIp(ctx),
        userAgent: ctx.request.headers['user-agent']
      };

      const result = await userService.loginByPhone(phone, password, loginInfo);

      ctx.logger.info('手机号登录成功', logMeta(ctx, { userId: result.user.id, phone }));
      ctx.body = result;
    } catch (error) {
      ctx.logger.error('手机号登录失败', logMeta(ctx, { phone, message: error.message }));
      throw error;
    }
  }

  /**
   * 身份证登录
   * POST /api/auth/login/id-card
   */
  async loginByIdCard(ctx) {
    const { idCard, password } = await validateValue(loginByIdCardSchema, ctx.request.body);

    try {
      const loginInfo = {
        ip: getClientIp(ctx),
        userAgent: ctx.request.headers['user-agent']
      };

      const result = await userService.loginByIdCard(idCard, password, loginInfo);

      ctx.logger.info('身份证登录成功', logMeta(ctx, { userId: result.user.id, idCard }));
      ctx.body = result;
    } catch (error) {
      ctx.logger.error('身份证登录失败', logMeta(ctx, { idCard, message: error.message }));
      throw error;
    }
  }

  /**
   * 统一登录接口（支持手机号或身份证）
   * POST /api/auth/login
   */
  async login(ctx) {
    const { account, accountType, password } = await validateValue(loginSchema, ctx.request.body);

    try {
      const loginInfo = {
        ip: getClientIp(ctx),
        userAgent: ctx.request.headers['user-agent']
      };

      const result = await userService.login(account, accountType, password, loginInfo);

      ctx.logger.info('登录成功', logMeta(ctx, { 
        userId: result.user.id, 
        account,
        accountType 
      }));
      ctx.body = result;
    } catch (error) {
      ctx.logger.error('登录失败', logMeta(ctx, { account, accountType, message: error.message }));
      throw error;
    }
  }

  /**
   * 用户注册
   * POST /api/auth/register
   */
  async register(ctx) {
    const userData = await validateValue(registerSchema, ctx.request.body);

    try {
      // 转换字段名以匹配模型
      const createData = {
        username: userData.username,
        phone: userData.phone,
        idCard: userData.idCard,
        password: userData.password,
        realName: userData.realName,
        email: userData.email
      };

      const user = await userService.createUser(createData);

      ctx.logger.info('用户注册成功', logMeta(ctx, { userId: user.id, phone: user.phone }));
      ctx.status = 201;
      ctx.body = {
        message: '注册成功',
        user: {
          id: user.id,
          username: user.username,
          phone: user.phone,
          idCard: user.id_card,
          realName: user.real_name,
          email: user.email,
          createdAt: user.created_at
        }
      };
    } catch (error) {
      ctx.logger.error('用户注册失败', logMeta(ctx, { message: error.message }));
      throw error;
    }
  }

  /**
   * 刷新令牌
   * POST /api/auth/refresh
   */
  async refreshToken(ctx) {
    const { refreshToken } = await validateValue(refreshTokenSchema, ctx.request.body);

    try {
      const result = await userService.refreshToken(refreshToken);

      ctx.logger.info('令牌刷新成功', logMeta(ctx));
      ctx.body = result;
    } catch (error) {
      ctx.logger.error('令牌刷新失败', logMeta(ctx, { message: error.message }));
      throw error;
    }
  }

  /**
   * 获取当前登录用户信息
   * GET /api/auth/me
   */
  async getCurrentUser(ctx) {
    try {
      const userId = ctx.state.user?.userId;
      
      if (!userId) {
        const error = new Error('未登录');
        error.status = 401;
        throw error;
      }

      const user = await userService.getUserById(userId);
      
      if (!user) {
        const error = new Error('用户不存在');
        error.status = 404;
        throw error;
      }

      ctx.logger.info('获取当前用户信息', logMeta(ctx, { userId }));
      ctx.body = {
        id: user.id,
        username: user.username,
        phone: user.phone,
        idCard: user.id_card,
        realName: user.real_name,
        avatar: user.avatar,
        email: user.email,
        status: user.status,
        lastLoginAt: user.last_login_at,
        lastLoginIp: user.last_login_ip,
        createdAt: user.created_at
      };
    } catch (error) {
      ctx.logger.error('获取当前用户信息失败', logMeta(ctx, { message: error.message }));
      throw error;
    }
  }

  /**
   * 修改密码
   * POST /api/auth/change-password
   */
  async changePassword(ctx) {
    const userId = ctx.state.user?.userId;
    
    if (!userId) {
      const error = new Error('未登录');
      error.status = 401;
      throw error;
    }

    const { oldPassword, newPassword } = await validateValue(changePasswordSchema, ctx.request.body);

    try {
      await userService.changePassword(userId, oldPassword, newPassword);

      ctx.logger.info('密码修改成功', logMeta(ctx, { userId }));
      ctx.body = { message: '密码修改成功' };
    } catch (error) {
      ctx.logger.error('密码修改失败', logMeta(ctx, { userId, message: error.message }));
      throw error;
    }
  }

  /**
   * 退出登录
   * POST /api/auth/logout
   */
  async logout(ctx) {
    const userId = ctx.state.user?.userId;
    
    ctx.logger.info('用户退出登录', logMeta(ctx, { userId }));
    
    // 这里可以实现 Token 黑名单等逻辑
    // 简单实现直接返回成功
    ctx.body = { message: '退出登录成功' };
  }
}

module.exports = new AuthController();
