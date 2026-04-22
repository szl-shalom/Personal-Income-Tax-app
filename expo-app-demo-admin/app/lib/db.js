/**
 * MySQL 数据库连接模块
 * 使用 mysql2 提供的数据库连接池
 */

const mysql = require('mysql2/promise');
const config = require('../../config/loader');



// 数据库连接池
let pool = null;

/**
 * 初始化数据库连接池
 */
function initPool() {
  const dbConfig = config.loadConfig().database || {};


  console.log('---------------数据库配置-----------------------')
  console.log(dbConfig)
  console.log('--------------------------------------')
  pool = mysql.createPool({
    host: dbConfig.connection?.host || 'localhost',
    port: dbConfig.connection?.port || 3306,
    user: dbConfig.connection?.user || 'root',
    password: dbConfig.connection?.password || '',
    database: dbConfig.connection?.database || 'test',
    waitForConnections: true,
    connectionLimit: dbConfig.pool?.max || 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
  });

  return pool;
}

/**
 * 获取数据库连接池实例
 * @returns {mysql.Pool}
 */
function getPool() {
  if (!pool) {
    return initPool();
  }
  return pool;
}

/**
 * 执行 SQL 查询
 * @param {string} sql - SQL 语句
 * @param {Array} params - 查询参数
 * @returns {Promise<Array>}
 */
async function query(sql, params = []) {
  const connectionPool = getPool();
  const [rows] = await connectionPool.execute(sql, params);
  return rows;
}

/**
 * 执行单个查询，返回第一条记录
 * @param {string} sql - SQL 语句
 * @param {Array} params - 查询参数
 * @returns {Promise<Object|null>}
 */
async function queryOne(sql, params = []) {
  const rows = await query(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

/**
 * 执行插入操作
 * @param {string} sql - SQL 语句
 * @param {Array} params - 查询参数
 * @returns {Promise<Object>} - 包含 insertId 的对象
 */
async function insert(sql, params = []) {
  const connectionPool = getPool();
  const [result] = await connectionPool.execute(sql, params);
  return {
    insertId: result.insertId,
    affectedRows: result.affectedRows
  };
}

/**
 * 执行更新操作
 * @param {string} sql - SQL 语句
 * @param {Array} params - 查询参数
 * @returns {Promise<Object>} - 包含 affectedRows 的对象
 */
async function update(sql, params = []) {
  const connectionPool = getPool();
  const [result] = await connectionPool.execute(sql, params);
  return {
    affectedRows: result.affectedRows,
    changedRows: result.changedRows
  };
}

/**
 * 执行删除操作
 * @param {string} sql - SQL 语句
 * @param {Array} params - 查询参数
 * @returns {Promise<Object>} - 包含 affectedRows 的对象
 */
async function remove(sql, params = []) {
  return update(sql, params);
}

/**
 * 获取事务连接
 * @returns {Promise<mysql.Connection>}
 */
async function getConnection() {
  const connectionPool = getPool();
  return await connectionPool.getConnection();
}

/**
 * 关闭数据库连接池
 */
async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

module.exports = {
  initPool,
  getPool,
  query,
  queryOne,
  insert,
  update,
  remove,
  getConnection,
  closePool
};
