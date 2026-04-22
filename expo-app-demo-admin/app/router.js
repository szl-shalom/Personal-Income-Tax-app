const { Router } = require('@koa/router');
const { validate } = require('./lib/validator');
const { registerSchema } = require('./schema/auth');

const router = new Router();

// 加载控制器
const homeController = require('./controller/home');
const userController = require('./controller/user');
const authController = require('./controller/auth');

/**
 * @swagger
 * tags:
 *   - name: 系统
 *     description: 系统相关接口
 */

/**
 * @swagger
 * /:
 *   get:
 *     summary: 首页
 *     description: 返回系统首页信息
 *     tags: [系统]
 *     responses:
 *       200:
 *         description: 成功
 *         content:
 *           text/html:
 *             schema:
 *               type: string
 */
router.get('/', homeController.index);

/**
 * @swagger
 * tags:
 *   - name: 认证
 *     description: 登录、注册、Token 刷新等认证相关接口
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: 统一登录
 *     description: 支持通过手机号或身份证号登录，自动识别账号类型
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
 *                 description: 手机号或身份证号
 *                 example: "13800138000"
 *               accountType:
 *                 type: string
 *                 enum: [phone, id_card]
 *                 default: phone
 *                 description: 账号类型
 *                 example: "phone"
 *               password:
 *                 type: string
 *                 description: 密码
 *                 example: "123456"
 *             required:
 *               - account
 *               - password
 *     responses:
 *       200:
 *         description: 登录成功
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       401:
 *         description: 登录失败，账号或密码错误
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       422:
 *         description: 参数验证失败
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/auth/login', authController.login);

/**
 * @swagger
 * /api/auth/login/phone:
 *   post:
 *     summary: 手机号登录
 *     description: 使用手机号和密码登录
 *     tags: [认证]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *                 pattern: '^1[3-9]\\d{9}$'
 *                 description: 手机号
 *                 example: "13800138000"
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 maxLength: 32
 *                 description: 密码
 *                 example: "123456"
 *             required:
 *               - phone
 *               - password
 *     responses:
 *       200:
 *         description: 登录成功
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       401:
 *         description: 登录失败
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/auth/login/phone', authController.loginByPhone);

/**
 * @swagger
 * /api/auth/login/id-card:
 *   post:
 *     summary: 身份证登录
 *     description: 使用身份证号和密码登录
 *     tags: [认证]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               idCard:
 *                 type: string
 *                 pattern: '^(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)$'
 *                 description: 身份证号（15位或18位）
 *                 example: "110101199001011234"
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 maxLength: 32
 *                 description: 密码
 *                 example: "123456"
 *             required:
 *               - idCard
 *               - password
 *     responses:
 *       200:
 *         description: 登录成功
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       401:
 *         description: 登录失败
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/auth/login/id-card', authController.loginByIdCard);

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: 用户注册
 *     description: 注册新用户，需要手机号、身份证号和密码
 *     tags: [认证]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 50
 *                 description: 用户名
 *                 example: "王五"
 *               phone:
 *                 type: string
 *                 pattern: '^1[3-9]\\d{9}$'
 *                 description: 手机号
 *                 example: "13700137000"
 *               idCard:
 *                 type: string
 *                 description: 身份证号
 *                 example: "110101199003033456"
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 maxLength: 32
 *                 description: 密码
 *                 example: "123456"
 *               realName:
 *                 type: string
 *                 maxLength: 50
 *                 description: 真实姓名（可选）
 *                 example: "王五"
 *               email:
 *                 type: string
 *                 format: email
 *                 description: 邮箱（可选）
 *                 example: "wangwu@example.com"
 *             required:
 *               - username
 *               - phone
 *               - idCard
 *               - password
 *     responses:
 *       201:
 *         description: 注册成功
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: "注册成功"
 *                     user:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           example: 3
 *                         username:
 *                           type: string
 *                           example: "王五"
 *                         phone:
 *                           type: string
 *                           example: "13700137000"
 *                         idCard:
 *                           type: string
 *                           example: "110101199003033456"
 *       409:
 *         description: 手机号或身份证号已被注册
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       422:
 *         description: 参数验证失败
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/auth/register', validate({ body: registerSchema }), authController.register);

/**
 * @swagger
 * /api/auth/refresh:
 *   post:
 *     summary: 刷新 Token
 *     description: 使用刷新令牌获取新的访问令牌
 *     tags: [认证]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 description: 刷新令牌
 *                 example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *             required:
 *               - refreshToken
 *     responses:
 *       200:
 *         description: 刷新成功
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                       example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *                     refreshToken:
 *                       type: string
 *                       example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *                     tokenType:
 *                       type: string
 *                       example: "Bearer"
 *                     expiresIn:
 *                       type: integer
 *                       example: 604800
 *       401:
 *         description: 刷新令牌无效或已过期
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/auth/refresh', authController.refreshToken);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: 获取当前用户信息
 *     description: 获取当前登录用户的详细信息
 *     tags: [认证]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: 成功获取用户信息
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         description: 未登录或 Token 已过期
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/api/auth/me', authController.getCurrentUser);

/**
 * @swagger
 * /api/auth/change-password:
 *   post:
 *     summary: 修改密码
 *     description: 修改当前登录用户的密码
 *     tags: [认证]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               oldPassword:
 *                 type: string
 *                 description: 原密码
 *                 example: "123456"
 *               newPassword:
 *                 type: string
 *                 minLength: 6
 *                 maxLength: 32
 *                 description: 新密码
 *                 example: "newpassword123"
 *             required:
 *               - oldPassword
 *               - newPassword
 *     responses:
 *       200:
 *         description: 密码修改成功
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: "密码修改成功"
 *       400:
 *         description: 原密码错误
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: 未登录
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/auth/change-password', authController.changePassword);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: 退出登录
 *     description: 用户退出登录
 *     tags: [认证]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: 退出登录成功
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: "退出登录成功"
 */
router.post('/api/auth/logout', authController.logout);

/**
 * @swagger
 * tags:
 *   - name: 用户
 *     description: 用户管理相关接口
 */

/**
 * @swagger
 * /api/user:
 *   get:
 *     summary: 获取用户列表
 *     description: 获取所有用户列表（不包含敏感信息）
 *     tags: [用户]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: 成功获取用户列表
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       401:
 *         description: 未登录
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/api/user', userController.list);

/**
 * @swagger
 * /api/user/{id}:
 *   get:
 *     summary: 获取用户详情
 *     description: 根据用户 ID 获取详细信息
 *     tags: [用户]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 用户 ID
 *         example: 1
 *     responses:
 *       200:
 *         description: 成功获取用户信息
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       404:
 *         description: 用户不存在
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/api/user/:id', userController.detail);

/**
 * @swagger
 * /api/user:
 *   post:
 *     summary: 创建用户
 *     description: 创建新用户（管理员功能）
 *     tags: [用户]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: 用户名
 *                 example: "张三"
 *               phone:
 *                 type: string
 *                 description: 手机号
 *                 example: "13800138000"
 *               idCard:
 *                 type: string
 *                 description: 身份证号
 *                 example: "110101199001011234"
 *               password:
 *                 type: string
 *                 description: 密码
 *                 example: "123456"
 *               realName:
 *                 type: string
 *                 description: 真实姓名
 *                 example: "张三"
 *               email:
 *                 type: string
 *                 description: 邮箱
 *                 example: "zhangsan@example.com"
 *             required:
 *               - username
 *               - phone
 *               - idCard
 *               - password
 *     responses:
 *       201:
 *         description: 创建成功
 *       409:
 *         description: 手机号或身份证号已存在
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/api/user', userController.create);

/**
 * @swagger
 * /api/user/{id}:
 *   put:
 *     summary: 更新用户
 *     description: 更新用户信息
 *     tags: [用户]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 用户 ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: 用户名
 *               realName:
 *                 type: string
 *                 description: 真实姓名
 *               avatar:
 *                 type: string
 *                 description: 头像 URL
 *               email:
 *                 type: string
 *                 description: 邮箱
 *               status:
 *                 type: integer
 *                 enum: [0, 1]
 *                 description: 状态（0-禁用，1-正常）
 *     responses:
 *       200:
 *         description: 更新成功
 *       404:
 *         description: 用户不存在
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put('/api/user/:id', userController.update);

/**
 * @swagger
 * /api/user/{id}:
 *   delete:
 *     summary: 删除用户
 *     description: 删除指定用户（软删除）
 *     tags: [用户]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 用户 ID
 *         example: 1
 *     responses:
 *       204:
 *         description: 删除成功
 *       404:
 *         description: 用户不存在
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete('/api/user/:id', userController.delete);

module.exports = router;
