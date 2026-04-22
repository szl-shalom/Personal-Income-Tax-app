/**
 * JWT 工具类
 * 用于生成和验证 JSON Web Token
 */

const jwt = require('jsonwebtoken');
const config = require('../../config/loader');

// JWT 密钥
const JWT_SECRET = process.env.JWT_SECRET || config.keys?.[0] || 'your-jwt-secret-key';

// Token 默认过期时间（7天）
const DEFAULT_EXPIRES_IN = '7d';

/**
 * 生成 JWT Token
 * @param {Object} payload - 要编码到 token 中的数据
 * @param {Object} options - jwt.sign 的选项
 * @returns {string} JWT Token
 */
function generateToken(payload, options = {}) {
  const signOptions = {
    expiresIn: options.expiresIn || DEFAULT_EXPIRES_IN,
    ...options
  };
  
  return jwt.sign(payload, JWT_SECRET, signOptions);
}

/**
 * 验证 JWT Token
 * @param {string} token - JWT Token
 * @returns {Object} 解码后的 payload
 * @throws {Error} 验证失败时抛出错误
 */
function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    const error = new Error('Token 无效或已过期');
    error.status = 401;
    error.code = 'TOKEN_INVALID';
    throw error;
  }
}

/**
 * 解码 JWT Token（不验证）
 * @param {string} token - JWT Token
 * @returns {Object|null} 解码后的 payload
 */
function decodeToken(token) {
  try {
    return jwt.decode(token);
  } catch (err) {
    return null;
  }
}

/**
 * 从请求头中提取 Token
 * @param {string} authHeader - Authorization 请求头
 * @returns {string|null} Token
 */
function extractTokenFromHeader(authHeader) {
  if (!authHeader) {
    return null;
  }
  
  const parts = authHeader.split(' ');
  if (parts.length === 2 && parts[0] === 'Bearer') {
    return parts[1];
  }
  
  return null;
}

/**
 * 生成刷新 Token
 * @param {Object} payload - 要编码到 token 中的数据
 * @returns {string} 刷新 Token
 */
function generateRefreshToken(payload) {
  return jwt.sign(
    { ...payload, type: 'refresh' },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
}

module.exports = {
  generateToken,
  verifyToken,
  decodeToken,
  extractTokenFromHeader,
  generateRefreshToken,
  JWT_SECRET
};
