# Swagger 接口文档

本文档介绍如何访问和使用项目的 Swagger 接口文档。

## 访问方式

启动服务后，可通过以下地址访问 Swagger 文档：

- **Swagger UI**: http://localhost:3000/api-docs
- **Swagger JSON**: http://localhost:3000/api-docs.json

## 启动服务

```bash
cd expo-app-demo-admin
npm run dev
```

服务启动后，控制台会显示：
```
✓ Swagger 规范生成成功
✓ Swagger UI 已配置，访问地址：http://localhost:{port}/api-docs
Server is running on http://localhost:3000
```

## 文档功能

### 1. 接口浏览
Swagger UI 提供了可视化的接口浏览功能，包含：
- 接口分组（认证、用户、系统）
- 请求方法和路径
- 详细的参数说明
- 响应示例

### 2. 在线调试
每个接口都支持在线调试：
1. 点击接口展开详情
2. 点击 "Try it out" 按钮
3. 填写请求参数
4. 点击 "Execute" 发送请求
5. 查看响应结果

### 3. 认证授权
对于需要登录的接口：
1. 先调用登录接口获取 Token
2. 点击页面右上角的 "Authorize" 按钮
3. 输入格式：`Bearer {your_token}`
4. 点击 "Authorize" 保存
5. 现在可以访问受保护的接口了

## 接口列表

### 认证相关

| 方法 | 路径 | 说明 | 需要认证 |
|------|------|------|----------|
| POST | /api/auth/login | 统一登录 | 否 |
| POST | /api/auth/login/phone | 手机号登录 | 否 |
| POST | /api/auth/login/id-card | 身份证登录 | 否 |
| POST | /api/auth/register | 用户注册 | 否 |
| POST | /api/auth/refresh | 刷新 Token | 否 |
| GET | /api/auth/me | 获取当前用户 | 是 |
| POST | /api/auth/change-password | 修改密码 | 是 |
| POST | /api/auth/logout | 退出登录 | 是 |

### 用户管理

| 方法 | 路径 | 说明 | 需要认证 |
|------|------|------|----------|
| GET | /api/user | 用户列表 | 是 |
| GET | /api/user/{id} | 用户详情 | 是 |
| POST | /api/user | 创建用户 | 是 |
| PUT | /api/user/{id} | 更新用户 | 是 |
| DELETE | /api/user/{id} | 删除用户 | 是 |

## 数据模型

### User（用户）

```json
{
  "id": 1,
  "username": "张三",
  "phone": "13800138000",
  "idCard": "110101199001011234",
  "realName": "张三",
  "avatar": "https://example.com/avatar.jpg",
  "email": "zhangsan@example.com",
  "status": 1,
  "lastLoginAt": "2026-04-10T12:00:00.000Z",
  "lastLoginIp": "127.0.0.1",
  "createdAt": "2026-04-01T10:00:00.000Z",
  "updatedAt": "2026-04-10T12:00:00.000Z"
}
```

### LoginResponse（登录响应）

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 604800,
    "user": { /* User对象 */ }
  }
}
```

### ErrorResponse（错误响应）

```json
{
  "success": false,
  "code": "UNAUTHORIZED",
  "message": "手机号或密码错误",
  "details": [
    {
      "field": "phone",
      "message": "手机号格式不正确"
    }
  ]
}
```

## 快速测试示例

### 1. 登录

在 Swagger UI 中找到 `POST /api/auth/login`，点击 "Try it out"，输入：

```json
{
  "account": "13800138000",
  "accountType": "phone",
  "password": "123456"
}
```

点击 "Execute"，复制返回的 `accessToken`。

### 2. 设置认证

点击右上角的 "Authorize"，输入：
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. 访问受保护接口

现在可以测试 `GET /api/auth/me` 获取当前用户信息了。

## 配置说明

Swagger 配置文件位于 `app/lib/swagger.js`，包含：
- API 基本信息（标题、描述、版本）
- 服务器地址
- 安全认证方案（BearerAuth）
- 可复用的数据模型（schemas）

接口注释采用 JSDoc 风格，定义在 `app/router.js` 中，例如：

```javascript
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: 统一登录
 *     description: 支持通过手机号或身份证号登录
 *     tags: [认证]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               account:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: 登录成功
 */
```

## 参考资料

- [OpenAPI 3.0 规范](https://swagger.io/specification/)
- [Swagger UI 文档](https://swagger.io/tools/swagger-ui/)
- [koa2-swagger-ui](https://github.com/scttcper/koa2-swagger-ui)
- [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc)
