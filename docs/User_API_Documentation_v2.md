# 用户API接口文档 v2.0

## 📋 概述

本文档描述了用户管理相关的API接口，包括用户注册、登录、密码重置、信息管理等功能。系统采用手机号作为主要登录方式，支持验证码验证和访问令牌认证。

### 🔑 重要更新

- **登录后自动生成access_token**：用户登录成功后会自动生成访问令牌
- **手机号认证**：所有用户操作都基于手机号进行
- **双因素认证**：支持验证码验证和访问令牌认证

## 🌐 基础信息

- **基础URL**: `http://localhost:3000`
- **API前缀**: `/api`
- **内容类型**: `application/json`
- **字符编码**: `UTF-8`

## 🔧 环境变量

| 变量名 | 描述 | 示例值 |
|--------|------|--------|
| `base_url` | API基础地址 | `http://localhost:3000` |
| `turnstile_token` | Turnstile验证令牌 | `your_turnstile_token_here` |
| `access_token` | 访问令牌 | `generated_after_login` |
| `user_id` | 用户ID | `1` |

## 📝 API接口详情

### 1. 用户注册

**接口地址**: `POST /api/user/register`

**功能描述**: 用户注册，使用手机号注册，需要验证码验证

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `phone` | string | 是 | 手机号 | 11位数字 |
| `password` | string | 是 | 密码 | 8-20位字符 |
| `display_name` | string | 是 | 显示名称 | 最大20字符 |
| `school` | string | 否 | 学校名称 | 最大100字符 |
| `college` | string | 否 | 学院名称 | 最大100字符 |
| `phone_verification_code` | string | 是 | 手机验证码 | 4位数字 |

**请求示例**:
```json
{
  "phone": "13800138000",
  "password": "12345678",
  "display_name": "测试用户",
  "school": "清华大学",
  "college": "计算机学院",
  "phone_verification_code": "1111"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

### 2. 用户登录

**接口地址**: `POST /api/user/login`

**功能描述**: 用户登录，使用手机号和密码登录，登录成功后自动生成access_token

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `phone` | string | 是 | 手机号 | 11位数字 |
| `password` | string | 是 | 密码 | 8-20位字符 |

**请求示例**:
```json
{
  "phone": "13800138000",
  "password": "12345678"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "",
  "data": {
    "id": 1,
    "username": "user_8000",
    "display_name": "测试用户",
    "role": 1,
    "status": 1,
    "group": "default",
    "school": "清华大学",
    "college": "计算机学院",
    "phone": "13800138000",
    "access_token": "generated_access_token_here"
  }
}
```

### 3. 发送手机验证码

**接口地址**: `GET /api/phone_verification`

**功能描述**: 发送手机验证码，用于注册和密码重置

**请求参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `phone` | string | 是 | 手机号 | `13800138000` |
| `turnstile` | string | 是 | Turnstile验证令牌 | `your_turnstile_token` |

**请求示例**:
```
GET /api/phone_verification?phone=13800138000&turnstile=your_turnstile_token
```

**响应示例**:
```json
{
  "success": true,
  "message": "验证码发送成功，请检查你的手机！"
}
```

### 4. 发送密码重置验证码

**接口地址**: `GET /api/reset_password`

**功能描述**: 发送密码重置验证码到手机号

**请求参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `phone` | string | 是 | 手机号 | `13800138000` |
| `turnstile` | string | 是 | Turnstile验证令牌 | `your_turnstile_token` |

**请求示例**:
```
GET /api/reset_password?phone=13800138000&turnstile=your_turnstile_token
```

**响应示例**:
```json
{
  "success": true,
  "message": "重置验证码发送成功，请检查手机！"
}
```

### 5. 验证重置验证码

**接口地址**: `POST /api/user/verify_reset_code`

**功能描述**: 验证密码重置验证码，验证成功后可以设置新密码

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `phone` | string | 是 | 手机号 | 11位数字 |
| `token` | string | 是 | 验证码 | 4位数字 |

**请求示例**:
```json
{
  "phone": "13800138000",
  "token": "1111"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "验证码验证成功！"
}
```

### 6. 重置密码

**接口地址**: `POST /api/user/reset_password`

**功能描述**: 设置新密码，需要先验证验证码

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `phone` | string | 是 | 手机号 | 11位数字 |
| `token` | string | 是 | 验证码 | 4位数字 |
| `password` | string | 是 | 新密码 | 8-20位字符 |

**请求示例**:
```json
{
  "phone": "13800138000",
  "token": "1111",
  "password": "newpassword123"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "密码重置成功"
}
```

### 7. 获取用户信息

**接口地址**: `GET /api/user/self`

**功能描述**: 获取当前登录用户信息，需要access_token认证

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/user/self" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "user_8000",
    "display_name": "测试用户",
    "role": 1,
    "status": 1,
    "group": "default",
    "school": "清华大学",
    "college": "计算机学院",
    "phone": "13800138000",
    "access_token": "your_access_token",
    "quota": 0,
    "used_quota": 0,
    "request_count": 0,
    "aff_code": "ABC123",
    "aff_count": 0,
    "aff_quota": 0,
    "aff_history_quota": 0,
    "inviter_id": 0
  }
}
```

### 8. 更新用户信息

**接口地址**: `PUT /api/user/self`

**功能描述**: 更新用户信息，包括显示名称、学校、学院等

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Content-Type` | 是 | 内容类型 | `application/json` |
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `display_name` | string | 否 | 显示名称 | 最大20字符 |
| `school` | string | 否 | 学校名称 | 最大100字符 |
| `college` | string | 否 | 学院名称 | 最大100字符 |

**请求示例**:
```json
{
  "display_name": "新显示名称",
  "school": "北京大学",
  "college": "信息学院"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "更新成功"
}
```

### 9. 修改密码

**接口地址**: `PUT /api/user/self`

**功能描述**: 修改用户密码，需要提供原密码

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Content-Type` | 是 | 内容类型 | `application/json` |
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `original_password` | string | 是 | 原密码 | 8-20位字符 |
| `password` | string | 是 | 新密码 | 8-20位字符 |

**请求示例**:
```json
{
  "original_password": "12345678",
  "password": "newpassword123"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "密码修改成功"
}
```

### 10. 生成访问令牌

**接口地址**: `GET /api/user/token`

**功能描述**: 生成新的访问令牌，用于API客户端认证

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/user/token" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "access_token": "new_generated_access_token"
  }
}
```

### 11. 获取邀请码

**接口地址**: `GET /api/user/aff`

**功能描述**: 获取用户的邀请码信息

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/user/aff" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "aff_code": "ABC123",
    "aff_count": 5,
    "aff_quota": 1000,
    "aff_history_quota": 5000
  }
}
```

### 12. 用户登出

**接口地址**: `GET /api/user/logout`

**功能描述**: 用户登出，清除session

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/user/logout"
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

### 13. 删除用户账户

**接口地址**: `DELETE /api/user/self`

**功能描述**: 删除当前用户账户，此操作不可逆

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X DELETE "http://localhost:3000/api/user/self" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "message": "账户删除成功"
}
```

## 📊 数据字段说明

### 用户信息字段

| 字段名 | 类型 | 描述 | 备注 |
|--------|------|------|------|
| `id` | int | 用户ID | 系统自动生成的主键 |
| `username` | string | 用户名 | 系统自动生成，格式：user_手机号后4位 |
| `display_name` | string | 显示名称 | 用户自定义的显示名称 |
| `phone` | string | 手机号 | 11位数字，唯一标识 |
| `school` | string | 学校名称 | 用户所属学校 |
| `college` | string | 学院名称 | 用户所属学院 |
| `role` | int | 用户角色 | 1:普通用户, 2:管理员, 3:超级管理员 |
| `status` | int | 用户状态 | 1:正常, 2:禁用 |
| `group` | string | 用户组 | 用户所属分组 |
| `access_token` | string | 访问令牌 | 用于API认证的令牌 |
| `quota` | int | 总配额 | 用户可用的总配额 |
| `used_quota` | int | 已用配额 | 用户已使用的配额 |
| `request_count` | int | 请求次数 | 用户的总请求次数 |
| `aff_code` | string | 邀请码 | 用户的邀请码 |
| `aff_count` | int | 邀请人数 | 通过该用户邀请注册的人数 |
| `aff_quota` | int | 邀请剩余额度 | 邀请奖励的剩余额度 |
| `aff_history_quota` | int | 邀请历史额度 | 邀请奖励的历史总额度 |
| `inviter_id` | int | 邀请人ID | 邀请该用户的用户ID |

### 验证码字段

| 字段名 | 类型 | 描述 | 备注 |
|--------|------|------|------|
| `phone_verification_code` | string | 手机验证码 | 临时字段，不保存到数据库 |
| `verification_code` | string | 邮箱验证码 | 临时字段，不保存到数据库 |

## 🔐 认证机制

### 1. Session认证
- 用于Web端用户登录
- 通过Cookie维护登录状态
- 适用于浏览器环境

### 2. Token认证
- 用于API客户端访问
- 需要两个请求头：
  - `Authorization`: 访问令牌
  - `New-Api-User`: 用户ID
- 适用于程序调用

### 3. 验证码认证
- 用于敏感操作验证
- 支持手机验证码
- 有效期：10分钟

## ⚠️ 错误码说明

| 错误码 | 描述 | 解决方案 |
|--------|------|----------|
| 400 | 请求参数错误 | 检查请求参数格式和必填字段 |
| 401 | 认证失败 | 检查access_token和user_id |
| 403 | 权限不足 | 检查用户角色和权限 |
| 404 | 资源不存在 | 检查请求的资源是否存在 |
| 429 | 请求过于频繁 | 降低请求频率，等待限制解除 |
| 500 | 服务器内部错误 | 联系管理员 |

## 🚀 使用流程

### 1. 用户注册流程
1. 调用发送验证码接口获取验证码
2. 使用验证码调用注册接口
3. 注册成功后即可登录

### 2. 用户登录流程
1. 调用登录接口
2. 登录成功后自动生成access_token
3. 保存access_token和user_id用于后续API调用

### 3. 密码重置流程
1. 调用发送重置验证码接口
2. 验证重置验证码
3. 设置新密码

### 4. API调用流程
1. 确保有有效的access_token和user_id
2. 在请求头中添加认证信息
3. 调用相应的API接口

## 📝 注意事项

1. **手机号唯一性**：每个手机号只能注册一个账户
2. **密码安全**：密码长度8-20位，建议包含字母、数字、特殊字符
3. **验证码有效期**：验证码有效期为10分钟
4. **访问令牌安全**：请妥善保管access_token，不要泄露给他人
5. **请求频率限制**：部分接口有频率限制，请合理控制请求频率
6. **Turnstile验证**：发送验证码需要Turnstile验证，请确保配置正确

## 🔧 测试建议

1. **使用Postman**：导入提供的Postman集合进行测试
2. **环境变量**：设置正确的环境变量，特别是base_url和turnstile_token
3. **测试数据**：使用提供的测试数据进行功能验证
4. **错误处理**：测试各种错误情况，确保错误处理正确
5. **性能测试**：测试接口响应时间和并发处理能力

## 📞 技术支持

如有问题，请联系技术支持团队或查看系统日志获取详细错误信息。

