# 登录接口 API 文档

本文档描述了个税 App 后端服务的登录认证相关接口。

## 数据库设置

### 1. 创建数据库

```sql
CREATE DATABASE IF NOT EXISTS tax_app DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 导入用户表

```bash
# 使用 MySQL 命令行导入
mysql -u root -p tax_app < database/user.sql
```

或在 MySQL 客户端中执行：

```sql
source /path/to/expo-app-demo-admin/database/user.sql
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，并配置数据库连接：

```bash
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tax_app
```

## 测试用户

数据库中已预设两个测试用户：

| 手机号 | 身份证号 | 密码 |
|--------|----------|------|
| 13800138000 | 110101199001011234 | 123456 |
| 13900139000 | 110101199002022345 | 123456 |

## API 接口列表

### 1. 统一登录接口

支持通过手机号或身份证号登录，自动识别账号类型。

```http
POST /api/auth/login
Content-Type: application/json
```

**请求参数：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| account | string | 是 | 手机号或身份证号 |
| accountType | string | 否 | 账号类型：`phone` 或 `id_card`，默认 `phone` |
| password | string | 是 | 密码 |

**请求示例（手机号登录）：**

```json
{
  "account": "13800138000",
  "accountType": "phone",
  "password": "123456"
}
```

**请求示例（身份证登录）：**

```json
{
  "account": "110101199001011234",
  "accountType": "id_card",
  "password": "123456"
}
```

**成功响应：**

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 604800,
    "user": {
      "id": 1,
      "username": "张三",
      "phone": "13800138000",
      "id_card": "110101199001011234",
      "real_name": "张三",
      "avatar": null,
      "email": "zhangsan@example.com",
      "status": 1,
      "last_login_at": "2026-04-10T12:00:00.000Z",
      "last_login_ip": "127.0.0.1",
      "created_at": "2026-04-01T10:00:00.000Z",
      "updated_at": "2026-04-10T12:00:00.000Z"
    }
  }
}
```

**失败响应：**

```json
{
  "success": false,
  "code": "UNAUTHORIZED",
  "message": "手机号或密码错误"
}
```

---

### 2. 手机号登录

专用手机号登录接口。

```http
POST /api/auth/login/phone
Content-Type: application/json
```

**请求参数：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| phone | string | 是 | 手机号（格式：1开头，11位数字） |
| password | string | 是 | 密码（6-32位） |

**请求示例：**

```json
{
  "phone": "13800138000",
  "password": "123456"
}
```

**响应格式：** 同统一登录接口

---

### 3. 身份证登录

专用身份证号登录接口。

```http
POST /api/auth/login/id-card
Content-Type: application/json
```

**请求参数：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| idCard | string | 是 | 身份证号（15位或18位） |
| password | string | 是 | 密码（6-32位） |

**请求示例：**

```json
{
  "idCard": "110101199001011234",
  "password": "123456"
}
```

**响应格式：** 同统一登录接口

---

### 4. 用户注册

```http
POST /api/auth/register
Content-Type: application/json
```

**请求参数：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| username | string | 是 | 用户名（2-50位） |
| phone | string | 是 | 手机号 |
| idCard | string | 是 | 身份证号 |
| password | string | 是 | 密码（6-32位） |
| realName | string | 否 | 真实姓名 |
| email | string | 否 | 邮箱 |

**请求示例：**

```json
{
  "username": "王五",
  "phone": "13700137000",
  "idCard": "110101199003033456",
  "password": "123456",
  "realName": "王五",
  "email": "wangwu@example.com"
}
```

**成功响应：**

```json
{
  "success": true,
  "data": {
    "message": "注册成功",
    "user": {
      "id": 3,
      "username": "王五",
      "phone": "13700137000",
      "idCard": "110101199003033456",
      "realName": "王五",
      "email": "wangwu@example.com",
      "createdAt": "2026-04-10T12:00:00.000Z"
    }
  }
}
```

---

### 5. 刷新 Token

使用刷新令牌获取新的访问令牌。

```http
POST /api/auth/refresh
Content-Type: application/json
```

**请求参数：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| refreshToken | string | 是 | 刷新令牌 |

**请求示例：**

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**成功响应：**

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 604800
  }
}
```

---

### 6. 获取当前用户信息

```http
GET /api/auth/me
Authorization: Bearer {accessToken}
```

**成功响应：**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "张三",
    "phone": "13800138000",
    "idCard": "110101199001011234",
    "realName": "张三",
    "avatar": null,
    "email": "zhangsan@example.com",
    "status": 1,
    "lastLoginAt": "2026-04-10T12:00:00.000Z",
    "lastLoginIp": "127.0.0.1",
    "createdAt": "2026-04-01T10:00:00.000Z"
  }
}
```

---

### 7. 修改密码

```http
POST /api/auth/change-password
Authorization: Bearer {accessToken}
Content-Type: application/json
```

**请求参数：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| oldPassword | string | 是 | 原密码 |
| newPassword | string | 是 | 新密码（6-32位） |

**请求示例：**

```json
{
  "oldPassword": "123456",
  "newPassword": "newpassword123"
}
```

**成功响应：**

```json
{
  "success": true,
  "data": {
    "message": "密码修改成功"
  }
}
```

---

### 8. 退出登录

```http
POST /api/auth/logout
Authorization: Bearer {accessToken}
```

**成功响应：**

```json
{
  "success": true,
  "data": {
    "message": "退出登录成功"
  }
}
```

---

## 认证说明

### Token 使用方式

在需要认证的接口请求头中添加：

```
Authorization: Bearer {accessToken}
```

### Token 有效期

- **Access Token**: 7天
- **Refresh Token**: 30天

### 错误码说明

| 状态码 | 错误码 | 说明 |
|--------|--------|------|
| 401 | UNAUTHORIZED | 未登录或登录已过期 |
| 401 | INVALID_TOKEN_FORMAT | Token 格式错误 |
| 401 | INVALID_TOKEN_TYPE | 使用了错误的 Token 类型 |
| 401 | TOKEN_INVALID | Token 无效或已过期 |
| 403 | FORBIDDEN | 无权访问 |
| 404 | NOT_FOUND | 资源不存在 |
| 409 | CONFLICT | 资源冲突（如手机号已注册） |
| 422 | VALIDATION_ERROR | 参数验证失败 |

---

## 测试示例

### 使用 cURL 测试登录

```bash
# 手机号登录
curl -X POST http://localhost:3000/api/auth/login/phone \
  -H "Content-Type: application/json" \
  -d '{"phone": "13800138000", "password": "123456"}'

# 身份证登录
curl -X POST http://localhost:3000/api/auth/login/id-card \
  -H "Content-Type: application/json" \
  -d '{"idCard": "110101199001011234", "password": "123456"}'

# 统一登录（手机号）
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"account": "13800138000", "accountType": "phone", "password": "123456"}'

# 获取用户信息（需要替换为实际的 token）
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 项目结构说明

```
expo-app-demo-admin/
├── app/
│   ├── controller/
│   │   └── auth.js          # 认证控制器
│   ├── service/
│   │   └── user.js          # 用户服务（含登录逻辑）
│   ├── model/
│   │   └── user.js          # 用户模型（MySQL 操作）
│   ├── schema/
│   │   └── auth.js          # 认证相关验证 Schema
│   ├── lib/
│   │   ├── db.js            # 数据库连接模块
│   │   ├── jwt.js           # JWT 工具类
│   │   └── validator.js     # 验证工具
│   ├── middleware/
│   │   └── auth.js          # JWT 认证中间件
│   └── router.js            # 路由配置
├── database/
│   └── user.sql             # 用户表 SQL
└── API.md                   # 本文档
```
