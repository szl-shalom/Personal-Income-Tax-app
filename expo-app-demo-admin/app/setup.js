/**
 * 应用挂载：静态资源、视图、中间件、路由等
 * 保持 app.js 只做「创建实例 + 调用 setup + 监听 + 启动」
 */
const path = require('path');
const fs = require('fs');
const bodyParser = require('koa-bodyparser');
const serveStatic = require('koa-static');
const views = require('@ladjs/koa-views');
const { koaSwagger } = require('koa2-swagger-ui');

const createRequestLogger = require('./middleware/requestLogger');
const createErrorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');
const middleware = require('./middleware');
const router = require('./router');
const { swaggerSpec, validateSwaggerSpec } = require('./lib/swagger');

const rootDir = path.join(__dirname, '..');

/**
 * 设置 Swagger UI
 * @param {Object} app - Koa 应用实例
 */
function setupSwagger(app) {
  // 验证 Swagger 规范
  validateSwaggerSpec();

  // 提供 Swagger JSON 文档接口
  app.use(async (ctx, next) => {
    if (ctx.path === '/api-docs.json') {
      ctx.body = swaggerSpec;
      return;
    }
    await next();
  });

  // 配置 Swagger UI
  app.use(
    koaSwagger({
      routePrefix: '/api-docs', // Swagger UI 访问路径
      swaggerOptions: {
        url: '/api-docs.json', // Swagger JSON 文档地址
        spec: swaggerSpec, // 也可以直接传入 spec
        docExpansion: 'list', // 默认展开方式：none, list, full
        defaultModelRendering: 'model',
        defaultModelExpandDepth: 3,
        displayOperationId: false,
        filter: true, // 启用过滤
        showRequestHeaders: true,
        supportedSubmitMethods: ['get', 'post', 'put', 'delete', 'patch'],
        validatorUrl: null, // 禁用在线验证
        // 持久化授权信息
        persistAuthorization: true,
        // 自定义样式
        syntaxHighlight: {
          activate: true,
          theme: 'agate'
        }
      },
      hideTopbar: false, // 显示顶部栏
      favicon: '/favicon.ico'
    })
  );

  console.log('✓ Swagger UI 已配置，访问地址：http://localhost:3000/api-docs');
}

function setup(app, config, logger) {
  // 静态资源
  if (config.static && config.static.enable !== false) {
    const staticPath = path.join(rootDir, config.static.dir || 'public');
    if (fs.existsSync(staticPath)) {
      app.use(serveStatic(staticPath, config.static.options || {}));
    }
  }

  // 视图
  if (config.view && config.view.enable !== false) {
    const viewPath = path.join(rootDir, config.view.root || 'app/view');
    if (fs.existsSync(viewPath)) {
      app.use(views(viewPath, config.view.options || { extension: 'ejs' }));
    }
  }

  // Body 解析
  app.use(bodyParser(config.bodyParser || {}));

  // 请求日志
  app.use(createRequestLogger(logger));

  // Swagger UI（在认证中间件之前，方便查看）
  setupSwagger(app);

  // 业务中间件（包含认证）
  if (middleware && typeof middleware === 'function') {
    app.use(middleware);
  }

  // 错误处理
  app.use(createErrorHandler(config, logger));

  // 路由
  app.use(router.routes()).use(router.allowedMethods());

  // 404 处理
  app.use(notFound);
}

module.exports = setup;
