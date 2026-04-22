/**
 * 用户服务层
 * 处理用户相关的业务逻辑
 */

const userModel = require('../model/user');
const jwt = require('../lib/jwt');

class UserService {
  /**
   * 获取用户列表
   * @returns {Promise<Array>}
   */
  async getUserList() {
    return await userModel.findAll();
  }

  /**
   * 根据 ID 获取用户详情
   * @param {number} id - 用户ID
   * @returns {Promise<Object|null>}
   */
  async getUserById(id) {
    return await userModel.findById(id);
  }

  /**
   * 创建用户
   * @param {Object} userData - 用户数据
   * @returns {Promise<Object>}
   */
  async createUser(userData) {
    // 检查手机号是否已存在
    const existingByPhone = await userModel.findByPhone(userData.phone);
    if (existingByPhone) {
      const error = new Error('手机号已被注册');
      error.status = 409;
      throw error;
    }

    // 检查身份证号是否已存在
    const existingByIdCard = await userModel.findByIdCard(userData.idCard);
    if (existingByIdCard) {
      const error = new Error('身份证号已被注册');
      error.status = 409;
      throw error;
    }

    return await userModel.create(userData);
  }

  /**
   * 更新用户
   * @param {number} id - 用户ID
   * @param {Object} userData - 更新数据
   * @returns {Promise<Object|null>}
   */
  async updateUser(id, userData) {
    const user = await userModel.findById(id);
    if (!user) {
      const error = new Error('用户不存在');
      error.status = 404;
      throw error;
    }

    return await userModel.update(id, userData);
  }

  /**
   * 删除用户
   * @param {number} id - 用户ID
   * @returns {Promise<boolean>}
   */
  async deleteUser(id) {
    const user = await userModel.findById(id);
    if (!user) {
      const error = new Error('用户不存在');
      error.status = 404;
      throw error;
    }

    return await userModel.delete(id);
  }

  /**
   * 手机号+密码登录
   * @param {string} phone - 手机号
   * @param {string} password - 密码
   * @param {Object} loginInfo - 登录信息（IP、UserAgent等）
   * @returns {Promise<Object>} 登录结果，包含token和用户信息
   */
  async loginByPhone(phone, password, loginInfo = {}) {
    // 查找用户
    const user = await userModel.findByPhone(phone);
    
    // 记录登录日志的基础数据
    const logData = {
      userId: user ? user.id : 0,
      loginType: 'phone',
      loginAccount: phone,
      ip: loginInfo.ip,
      userAgent: loginInfo.userAgent,
      loginStatus: 0,
      failReason: null
    };

    // 用户不存在
    if (!user) {
      logData.failReason = '用户不存在';
      await userModel.createLoginLog(logData);
      
      const error = new Error('手机号或密码错误');
      error.status = 401;
      throw error;
    }

    // 检查用户状态
    if (user.status !== 1) {
      logData.failReason = '账号已被禁用';
      await userModel.createLoginLog(logData);
      
      const error = new Error('账号已被禁用，请联系管理员');
      error.status = 403;
      throw error;
    }

    // 验证密码
    const isPasswordValid = await userModel.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      logData.failReason = '密码错误';
      await userModel.createLoginLog(logData);
      
      const error = new Error('手机号或密码错误');
      error.status = 401;
      throw error;
    }

    // 登录成功，更新最后登录信息
    await userModel.updateLastLogin(user.id, loginInfo.ip);
    
    // 记录成功日志
    logData.loginStatus = 1;
    logData.userId = user.id;
    await userModel.createLoginLog(logData);

    // 生成 Token
    const tokenPayload = {
      userId: user.id,
      username: user.username,
      phone: user.phone
    };

    const accessToken = jwt.generateToken(tokenPayload, { expiresIn: '7d' });
    const refreshToken = jwt.generateRefreshToken({ userId: user.id });

    // 返回用户信息（不包含密码）
    const { password: _, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: 7 * 24 * 60 * 60, // 7天（秒）
      user: userWithoutPassword
    };
  }

  /**
   * 身份证+密码登录
   * @param {string} idCard - 身份证号
   * @param {string} password - 密码
   * @param {Object} loginInfo - 登录信息（IP、UserAgent等）
   * @returns {Promise<Object>} 登录结果，包含token和用户信息
   */
  async loginByIdCard(idCard, password, loginInfo = {}) {
    // 查找用户
    const user = await userModel.findByIdCard(idCard);
    
    // 记录登录日志的基础数据
    const logData = {
      userId: user ? user.id : 0,
      loginType: 'id_card',
      loginAccount: idCard,
      ip: loginInfo.ip,
      userAgent: loginInfo.userAgent,
      loginStatus: 0,
      failReason: null
    };

    // 用户不存在
    if (!user) {
      logData.failReason = '用户不存在';
      await userModel.createLoginLog(logData);
      
      const error = new Error('身份证号或密码错误');
      error.status = 401;
      throw error;
    }

    // 检查用户状态
    if (user.status !== 1) {
      logData.failReason = '账号已被禁用';
      await userModel.createLoginLog(logData);
      
      const error = new Error('账号已被禁用，请联系管理员');
      error.status = 403;
      throw error;
    }

    // 验证密码
    const isPasswordValid = await userModel.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      logData.failReason = '密码错误';
      await userModel.createLoginLog(logData);
      
      const error = new Error('身份证号或密码错误');
      error.status = 401;
      throw error;
    }

    // 登录成功，更新最后登录信息
    await userModel.updateLastLogin(user.id, loginInfo.ip);
    
    // 记录成功日志
    logData.loginStatus = 1;
    logData.userId = user.id;
    await userModel.createLoginLog(logData);

    // 生成 Token
    const tokenPayload = {
      userId: user.id,
      username: user.username,
      phone: user.phone
    };

    const accessToken = jwt.generateToken(tokenPayload, { expiresIn: '7d' });
    const refreshToken = jwt.generateRefreshToken({ userId: user.id });

    // 返回用户信息（不包含密码）
    const { password: _, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: 7 * 24 * 60 * 60, // 7天（秒）
      user: userWithoutPassword
    };
  }

  /**
   * 统一登录接口（根据账号类型自动判断）
   * @param {string} account - 账号（手机号或身份证号）
   * @param {string} accountType - 账号类型（phone/id_card）
   * @param {string} password - 密码
   * @param {Object} loginInfo - 登录信息
   * @returns {Promise<Object>}
   */
  async login(account, accountType, password, loginInfo = {}) {
    if (accountType === 'id_card') {
      return await this.loginByIdCard(account, password, loginInfo);
    }
    return await this.loginByPhone(account, password, loginInfo);
  }

  /**
   * 刷新 Token
   * @param {string} refreshToken - 刷新令牌
   * @returns {Promise<Object>} 新的 Token
   */
  async refreshToken(refreshToken) {
    try {
      const payload = jwt.verifyToken(refreshToken);
      
      // 检查是否为刷新令牌
      if (payload.type !== 'refresh') {
        const error = new Error('无效的刷新令牌');
        error.status = 401;
        throw error;
      }

      // 检查用户是否存在且正常
      const user = await userModel.findById(payload.userId);
      if (!user || user.status !== 1) {
        const error = new Error('用户不存在或已被禁用');
        error.status = 401;
        throw error;
      }

      // 生成新的 Token
      const tokenPayload = {
        userId: user.id,
        username: user.username,
        phone: user.phone
      };

      const newAccessToken = jwt.generateToken(tokenPayload, { expiresIn: '7d' });
      const newRefreshToken = jwt.generateRefreshToken({ userId: user.id });

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        tokenType: 'Bearer',
        expiresIn: 7 * 24 * 60 * 60
      };
    } catch (err) {
      if (err.status) throw err;
      
      const error = new Error('刷新令牌无效或已过期');
      error.status = 401;
      throw error;
    }
  }

  /**
   * 修改密码
   * @param {number} userId - 用户ID
   * @param {string} oldPassword - 原密码
   * @param {string} newPassword - 新密码
   * @returns {Promise<boolean>}
   */
  async changePassword(userId, oldPassword, newPassword) {
    // 获取用户（需要密码字段）
    const user = await userModel.findById(userId);
    if (!user) {
      const error = new Error('用户不存在');
      error.status = 404;
      throw error;
    }

    // 验证原密码
    const isOldPasswordValid = await userModel.verifyPassword(oldPassword, user.password);
    if (!isOldPasswordValid) {
      const error = new Error('原密码错误');
      error.status = 400;
      throw error;
    }

    // 更新密码
    return await userModel.updatePassword(userId, newPassword);
  }
}

module.exports = new UserService();
