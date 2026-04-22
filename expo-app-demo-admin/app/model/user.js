/**
 * 用户数据模型
 * 负责用户数据的访问和持久化
 */

const db = require('../lib/db');
const bcrypt = require('bcryptjs');

class UserModel {
  /**
   * 根据手机号查找用户
   * @param {string} phone - 手机号
   * @returns {Promise<Object|null>} 用户对象
   */
  async findByPhone(phone) {
    const sql = `
      SELECT 
        id, username, phone, id_card, password, real_name, 
        avatar, email, status, last_login_at, last_login_ip, 
        created_at, updated_at
      FROM users 
      WHERE phone = ? 
      LIMIT 1
    `;
    return await db.queryOne(sql, [phone]);
  }

  /**
   * 根据身份证号查找用户
   * @param {string} idCard - 身份证号
   * @returns {Promise<Object|null>} 用户对象
   */
  async findByIdCard(idCard) {
    const sql = `
      SELECT 
        id, username, phone, id_card, password, real_name, 
        avatar, email, status, last_login_at, last_login_ip, 
        created_at, updated_at
      FROM users 
      WHERE id_card = ? 
      LIMIT 1
    `;
    return await db.queryOne(sql, [idCard]);
  }

  /**
   * 根据 ID 查找用户
   * @param {number} id - 用户ID
   * @returns {Promise<Object|null>} 用户对象
   */
  async findById(id) {
    const sql = `
      SELECT 
        id, username, phone, id_card, real_name, 
        avatar, email, status, last_login_at, last_login_ip, 
        created_at, updated_at
      FROM users 
      WHERE id = ? 
      LIMIT 1
    `;
    return await db.queryOne(sql, [id]);
  }

  /**
   * 获取用户列表
   * @returns {Promise<Array>} 用户列表
   */
  async findAll() {
    const sql = `
      SELECT 
        id, username, phone, id_card, real_name, 
        avatar, email, status, last_login_at, created_at
      FROM users 
      WHERE status = 1
      ORDER BY created_at DESC
    `;
    return await db.query(sql);
  }

  /**
   * 创建用户
   * @param {Object} userData - 用户数据
   * @returns {Promise<Object>} 创建的用户
   */
  async create(userData) {
    // 加密密码
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    const sql = `
      INSERT INTO users 
        (username, phone, id_card, password, real_name, avatar, email, status)
      VALUES 
        (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await db.insert(sql, [
      userData.username,
      userData.phone,
      userData.idCard,
      hashedPassword,
      userData.realName || null,
      userData.avatar || null,
      userData.email || null,
      userData.status || 1
    ]);

    return await this.findById(result.insertId);
  }

  /**
   * 更新用户
   * @param {number} id - 用户ID
   * @param {Object} userData - 更新数据
   * @returns {Promise<Object|null>} 更新后的用户
   */
  async update(id, userData) {
    const allowedFields = ['username', 'real_name', 'avatar', 'email', 'status'];
    const updates = [];
    const values = [];

    for (const key of allowedFields) {
      if (userData[key] !== undefined) {
        updates.push(`${key} = ?`);
        values.push(userData[key]);
      }
    }

    if (updates.length === 0) {
      return await this.findById(id);
    }

    values.push(id);
    const sql = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
    
    await db.update(sql, values);
    return await this.findById(id);
  }

  /**
   * 更新用户密码
   * @param {number} id - 用户ID
   * @param {string} newPassword - 新密码（明文）
   * @returns {Promise<boolean>}
   */
  async updatePassword(id, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const sql = 'UPDATE users SET password = ? WHERE id = ?';
    const result = await db.update(sql, [hashedPassword, id]);
    return result.affectedRows > 0;
  }

  /**
   * 更新最后登录信息
   * @param {number} id - 用户ID
   * @param {string} ip - 登录IP
   * @returns {Promise<boolean>}
   */
  async updateLastLogin(id, ip) {
    const sql = 'UPDATE users SET last_login_at = NOW(), last_login_ip = ? WHERE id = ?';
    const result = await db.update(sql, [ip, id]);
    return result.affectedRows > 0;
  }

  /**
   * 删除用户
   * @param {number} id - 用户ID
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    const sql = 'UPDATE users SET status = 0 WHERE id = ?';
    const result = await db.update(sql, [id]);
    return result.affectedRows > 0;
  }

  /**
   * 验证密码
   * @param {string} password - 明文密码
   * @param {string} hashedPassword - 加密后的密码
   * @returns {Promise<boolean>}
   */
  async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  /**
   * 记录登录日志
   * @param {Object} logData - 日志数据
   */
  async createLoginLog(logData) {
    const sql = `
      INSERT INTO login_logs 
        (user_id, login_type, login_account, ip, user_agent, login_status, fail_reason)
      VALUES 
        (?, ?, ?, ?, ?, ?, ?)
    `;
    
    await db.insert(sql, [
      logData.userId,
      logData.loginType,
      logData.loginAccount,
      logData.ip || null,
      logData.userAgent || null,
      logData.loginStatus,
      logData.failReason || null
    ]);
  }
}

module.exports = new UserModel();
