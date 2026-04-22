/**
 * 认证相关验证 Schema
 * 使用 Joi 定义登录、注册等接口的参数校验规则
 */

const Joi = require('joi');

/**
 * 手机号登录请求体验证
 */
const loginByPhoneSchema = Joi.object({
  phone: Joi.string()
    .pattern(/^1[3-9]\d{9}$/)
    .required()
    .messages({
      'string.pattern.base': '手机号格式不正确',
      'any.required': '手机号不能为空'
    }),
  password: Joi.string()
    .min(6)
    .max(32)
    .required()
    .messages({
      'string.min': '密码长度不能少于6位',
      'string.max': '密码长度不能超过32位',
      'any.required': '密码不能为空'
    })
}).options({ stripUnknown: true });

/**
 * 身份证登录请求体验证
 */
const loginByIdCardSchema = Joi.object({
  idCard: Joi.string()
    .pattern(/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/)
    .required()
    .messages({
      'string.pattern.base': '身份证号格式不正确',
      'any.required': '身份证号不能为空'
    }),
  password: Joi.string()
    .min(6)
    .max(32)
    .required()
    .messages({
      'string.min': '密码长度不能少于6位',
      'string.max': '密码长度不能超过32位',
      'any.required': '密码不能为空'
    })
}).options({ stripUnknown: true });

/**
 * 统一登录接口（支持手机号或身份证）
 */
const loginSchema = Joi.object({
  account: Joi.string()
    .required()
    .messages({
      'any.required': '账号不能为空'
    }),
  accountType: Joi.string()
    .valid('phone', 'id_card')
    .default('phone')
    .messages({
      'any.only': '账号类型只能是 phone 或 id_card'
    }),
  password: Joi.string()
    .min(6)
    .max(32)
    .required()
    .messages({
      'string.min': '密码长度不能少于6位',
      'string.max': '密码长度不能超过32位',
      'any.required': '密码不能为空'
    })
}).options({ stripUnknown: true });

/**
 * 注册请求体验证
 */
const registerSchema = Joi.object({
  username: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.min': '用户名长度不能少于2位',
      'string.max': '用户名长度不能超过50位',
      'any.required': '用户名不能为空'
    }),
  phone: Joi.string()
    .pattern(/^1[3-9]\d{9}$/)
    .required()
    .messages({
      'string.pattern.base': '手机号格式不正确',
      'any.required': '手机号不能为空'
    }),
  idCard: Joi.string()
    .pattern(/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/)
    .required()
    .messages({
      'string.pattern.base': '身份证号格式不正确',
      'any.required': '身份证号不能为空'
    }),
  password: Joi.string()
    .min(6)
    .max(32)
    .required()
    .messages({
      'string.min': '密码长度不能少于6位',
      'string.max': '密码长度不能超过32位',
      'any.required': '密码不能为空'
    }),
  realName: Joi.string()
    .max(50)
    .optional()
    .messages({
      'string.max': '真实姓名长度不能超过50位'
    }),
  email: Joi.string()
    .email()
    .optional()
    .messages({
      'string.email': '邮箱格式不正确'
    })
}).options({ stripUnknown: true });

/**
 * 刷新 Token 请求体验证
 */
const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string()
    .required()
    .messages({
      'any.required': '刷新令牌不能为空'
    })
}).options({ stripUnknown: true });

/**
 * 修改密码请求体验证
 */
const changePasswordSchema = Joi.object({
  oldPassword: Joi.string()
    .required()
    .messages({
      'any.required': '原密码不能为空'
    }),
  newPassword: Joi.string()
    .min(6)
    .max(32)
    .required()
    .messages({
      'string.min': '新密码长度不能少于6位',
      'string.max': '新密码长度不能超过32位',
      'any.required': '新密码不能为空'
    })
}).options({ stripUnknown: true });

module.exports = {
  loginByPhoneSchema,
  loginByIdCardSchema,
  loginSchema,
  registerSchema,
  refreshTokenSchema,
  changePasswordSchema
};
