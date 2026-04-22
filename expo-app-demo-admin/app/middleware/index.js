/**
 * 中间件入口文件
 * 统一管理和导出所有中间件
 */

const authMiddleware = require('./auth');
const db = require('../lib/db');

// 数据库连接初始化标记
let dbInitialized = false;

/**
 * 初始化数据库连接
 */
async function initDatabase() {
  if (!dbInitialized) {
    try {
      db.initPool();
      dbInitialized = true;
      console.log('✓ 数据库连接池已初始化');
    } catch (error) {
      console.error('✗ 数据库连接池初始化失败:', error.message);
      // 不抛出错误，让应用在无数据库模式下运行
    }
  }
}

// 组合中间件：按顺序执行，确保 next 链正确传递
module.exports = async (ctx, next) => {
  // 1. 初始化数据库连接（只执行一次）
  if (!dbInitialized) {
    await initDatabase();
  }
  
  // 2. 请求时间中间件
  ctx.requestTime = Date.now();
  
  // 3. JWT 认证中间件
  await authMiddleware(ctx, async () => {
    // 4. 等待后续中间件执行
    await next();
  });
  
  // 5. API响应格式中间件（在响应返回前处理）
  // 如果是API请求，统一响应格式（错误响应除外）
  if (ctx.path.startsWith('/api') && ctx.status < 400) {
    if (ctx.body && typeof ctx.body === 'object' && !ctx.body.hasOwnProperty('success')) {
      ctx.body = {
        success: true,
        data: ctx.body
      };
    }
  }
};
