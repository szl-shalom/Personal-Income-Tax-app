/**
 * Swagger 配置
 * 生成 OpenAPI 3.0 文档
 */

const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');

// Swagger 基础配置
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '个税 App API 文档',
      description: '个税 App 后端服务接口文档 - 支持手机号/身份证号登录',
      version: '1.0.0',
      contact: {
        name: '技术支持',
        email: 'support@example.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: '本地开发服务器'
      },
      {
        url: 'http://api.example.com',
        description: '生产环境服务器'
      }
    ],
    // 全局安全定义
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: '请输入 JWT Token，格式：Bearer {token}'
        }
      },
      // 可复用的 schemas
      schemas: {
        // 用户模型
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            username: { type: 'string', example: '张三' },
            phone: { type: 'string', example: '13800138000' },
            idCard: { type: 'string', example: '110101199001011234' },
            realName: { type: 'string', example: '张三' },
            avatar: { type: 'string', nullable: true, example: 'https://example.com/avatar.jpg' },
            email: { type: 'string', nullable: true, example: 'zhangsan@example.com' },
            status: { type: 'integer', example: 1, description: '0-禁用，1-正常' },
            lastLoginAt: { type: 'string', format: 'date-time', example: '2026-04-10T12:00:00.000Z' },
            lastLoginIp: { type: 'string', example: '127.0.0.1' },
            createdAt: { type: 'string', format: 'date-time', example: '2026-04-01T10:00:00.000Z' },
            updatedAt: { type: 'string', format: 'date-time', example: '2026-04-10T12:00:00.000Z' }
          },
          required: ['id', 'username', 'phone', 'idCard', 'status']
        },
        // 登录响应
        LoginResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: {
              type: 'object',
              properties: {
                accessToken: { 
                  type: 'string', 
                  example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' 
                },
                refreshToken: { 
                  type: 'string', 
                  example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' 
                },
                tokenType: { type: 'string', example: 'Bearer' },
                expiresIn: { type: 'integer', example: 604800, description: 'Token 有效期（秒）' },
                user: { $ref: '#/components/schemas/User' }
              }
            }
          }
        },
        // 错误响应
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            code: { type: 'string', example: 'UNAUTHORIZED' },
            message: { type: 'string', example: '手机号或密码错误' },
            details: {
              type: 'array',
              nullable: true,
              items: {
                type: 'object',
                properties: {
                  field: { type: 'string', example: 'phone' },
                  message: { type: 'string', example: '手机号格式不正确' }
                }
              }
            }
          },
          required: ['success', 'message']
        },
        // 成功响应（通用）
        SuccessResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'object' }
          }
        }
      },
      // 可复用的参数
      parameters: {
        AuthorizationHeader: {
          in: 'header',
          name: 'Authorization',
          required: true,
          schema: { type: 'string' },
          description: 'Bearer Token，格式：Bearer {accessToken}'
        }
      }
    },
    // 全局标签
    tags: [
      { name: '认证', description: '登录、注册、Token 刷新等认证相关接口' },
      { name: '用户', description: '用户管理相关接口' },
      { name: '系统', description: '系统相关接口' }
    ]
  },
  // 扫描包含 Swagger 注释的文件
  apis: [
    path.join(__dirname, '../router.js'),
    path.join(__dirname, '../controller/*.js'),
    path.join(__dirname, '../schema/*.js')
  ]
};

// 生成 Swagger 规范
const swaggerSpec = swaggerJsdoc(options);

// 验证 Swagger 规范
function validateSwaggerSpec() {
  if (!swaggerSpec || Object.keys(swaggerSpec).length === 0) {
    console.error('Swagger 规范生成失败');
    return false;
  }
  console.log('✓ Swagger 规范生成成功');
  return true;
}

module.exports = {
  swaggerSpec,
  validateSwaggerSpec
};
