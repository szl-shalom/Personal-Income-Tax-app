-- 用户表结构
-- 支持手机号和身份证号登录

CREATE TABLE IF NOT EXISTS `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` VARCHAR(50) NOT NULL COMMENT '用户名',
  `phone` VARCHAR(20) NOT NULL COMMENT '手机号',
  `id_card` VARCHAR(18) NOT NULL COMMENT '身份证号',
  `password` VARCHAR(255) NOT NULL COMMENT '密码（加密存储）',
  `real_name` VARCHAR(50) DEFAULT NULL COMMENT '真实姓名',
  `avatar` VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
  `email` VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
  `status` TINYINT UNSIGNED NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `last_login_at` DATETIME DEFAULT NULL COMMENT '最后登录时间',
  `last_login_ip` VARCHAR(50) DEFAULT NULL COMMENT '最后登录IP',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_phone` (`phone`),
  UNIQUE KEY `uk_id_card` (`id_card`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 登录日志表
CREATE TABLE IF NOT EXISTS `login_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `login_type` VARCHAR(20) NOT NULL COMMENT '登录方式：phone-手机号，id_card-身份证号',
  `login_account` VARCHAR(50) NOT NULL COMMENT '登录账号',
  `ip` VARCHAR(50) DEFAULT NULL COMMENT '登录IP',
  `user_agent` VARCHAR(500) DEFAULT NULL COMMENT '用户代理',
  `login_status` TINYINT UNSIGNED NOT NULL DEFAULT 1 COMMENT '登录状态：0-失败，1-成功',
  `fail_reason` VARCHAR(255) DEFAULT NULL COMMENT '失败原因',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='登录日志表';

-- 插入测试用户数据
-- 密码为：123456（使用 bcryptjs 加密后的值）
-- 注意：这是测试数据，生产环境请使用安全的密码

INSERT INTO `users` (`username`, `phone`, `id_card`, `password`, `real_name`, `email`, `status`) VALUES
('张三', '13800138000', '110101199001011234', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjXZ.P9Y.0Xj4WzV3Q3q4W1K3L1xL1C', '张三', 'zhangsan@example.com', 1),
('李四', '13900139000', '110101199002022345', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjXZ.P9Y.0Xj4WzV3Q3q4W1K3L1xL1C', '李四', 'lisi@example.com', 1)
ON DUPLICATE KEY UPDATE `updated_at` = CURRENT_TIMESTAMP;

-- 默认密码说明：
-- 所有测试用户的密码都是：123456
-- bcryptjs 加密后的密码是：$2a$10$N9qo8uLOickgx2ZMRZoMyeIjXZ.P9Y.0Xj4WzV3Q3q4W1K3L1xL1C
