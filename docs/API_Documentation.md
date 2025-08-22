# 用户管理API文档

## 概述
本文档描述了用户管理相关的API接口，包括注册、登录、信息管理等功能。

## 基础信息
- **基础URL**: `http://localhost:3000`
- **认证方式**: Bearer Token + UserID Header
- **数据格式**: JSON
- **字符编码**: UTF-8



## API接口列表

### 1. 发送手机验证码
**接口**: `GET /api/phone_verification`

**描述**: 发送手机验证码，用于注册或绑定手机号

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| phone | string | 是 | 手机号（11位数字） |
| turnstile | string | 是 | Turnstile验证令牌 |

**请求示例**:
```
GET /api/phone_verification?phone=13800138000&turnstile=test_token
```

**响应示例**:
```json
{
  "success": true,
  "message": "",
  "data": "1111"
}
```

**错误响应**:
```json
{
  "success": false,
  "message": "无效的手机号格式"
}
```

---

### 2. 用户注册
**接口**: `POST /api/user/register`

**描述**: 用户注册接口，使用手机号注册

**请求头**:
```
Content-Type: application/json
```

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| phone | string | 是 | 手机号（11位数字） |
| phone_verification_code | string | 是 | 手机验证码 |
| password | string | 是 | 密码（8-20位） |
| display_name | string | 否 | 姓名 |
| school | string | 否 | 学校名称 |
| college | string | 否 | 学院名称 |
 

**请求示例**:
```json
{
  "phone": "13800138000",
  "phone_verification_code": "1111",
  "password": "12345678",
  "display_name": "测试用户",
  "school": "测试大学",
  "college": "计算机学院" 
}
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

**错误响应**:
```json
{
  "success": false,
  "message": "手机号已存在，或已注销"
}
```

---

### 3. 用户登录
**接口**: `POST /api/user/login`

**描述**: 用户登录接口，使用手机号和密码登录

**请求头**:
```
Content-Type: application/json
```

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| phone | string | 是 | 手机号 |
| password | string | 是 | 密码 |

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
    "school": "测试大学",
    "college": "计算机学院",
    "phone": "13800138000"
  }
}
```

**错误响应**:
```json
{
  "success": false,
  "message": "手机号或密码错误，或用户已被封禁"
}
```

---

### 4. 发送密码重置验证码
**接口**: `GET /api/reset_password`

**描述**: 发送密码重置验证码

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| phone | string | 是 | 手机号 |
| turnstile | string | 是 | Turnstile验证令牌 |

**请求示例**:
```
GET /api/reset_password?phone=13800138000&turnstile=test_token
```

**响应示例**:
```json
{
  "success": true,
  "message": "",
  "data": "1111"
}
```

---

### 5. 重置密码
**接口**: `POST /api/user/reset`

**描述**: 重置用户密码

**请求头**:
```
Content-Type: application/json
```

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| phone | string | 是 | 手机号 |
| token | string | 是 | 验证码 |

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
  "message": "",
  "data": "87654321"
}
```

---

### 6. 获取用户信息
**接口**: `GET /api/user/self`

**描述**: 获取当前登录用户的详细信息

**请求头**:
```
Authorization: Bearer {access_token}
UserID: {user_id}
```

**请求示例**:
```
GET /api/user/self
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
    "email": "test@example.com",
    "quota": 1000000,
    "used_quota": 50000,
    "request_count": 100,
    "group": "default",
    "school": "测试大学",
    "college": "计算机学院",
    "phone": "13800138000",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### 7. 更新用户信息
**接口**: `PUT /api/user/self`

**描述**: 更新当前用户的信息

**请求头**:
```
Content-Type: application/json
Authorization: Bearer {access_token}
UserID: {user_id}
```

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| username | string | 否 | 用户名（只读） |
| display_name | string | 否 | 显示名称 |
| school | string | 否 | 学校名称 |
| college | string | 否 | 学院名称 |
| phone | string | 否 | 手机号（只读） |

**请求示例**:
```json
{
  "username": "user_8000",
  "display_name": "更新后的显示名称",
  "school": "更新后的大学",
  "college": "更新后的学院",
  "phone": "13800138000"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

---

### 8. 修改密码
**接口**: `PUT /api/user/self`

**描述**: 修改用户密码，需要提供原密码

**请求头**:
```
Content-Type: application/json
Authorization: Bearer {access_token}
UserID: {user_id}
```

**请求参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| original_password | string | 是 | 原密码 |
| password | string | 是 | 新密码 |

**请求示例**:
```json
{
  "username": "user_8000",
  "original_password": "12345678",
  "password": "87654321",
  "display_name": "测试用户",
  "school": "测试大学",
  "college": "计算机学院",
  "phone": "13800138000"
}
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

**错误响应**:
```json
{
  "success": false,
  "message": "原密码错误"
}
```

---

### 9. 生成访问令牌
**接口**: `GET /api/user/token`

**描述**: 生成用户的访问令牌

**请求头**:
```
Authorization: Bearer {access_token}
UserID: {user_id}
```

**请求示例**:
```
GET /api/user/token
```

**响应示例**:
```json
{
  "success": true,
  "message": "",
  "data": "new_access_token_here"
}
```

---

### 10. 获取邀请码
**接口**: `GET /api/user/aff`

**描述**: 获取用户的邀请码

**请求头**:
```
Authorization: Bearer {access_token}
UserID: {user_id}
```

**请求示例**:
```
GET /api/user/aff
```

**响应示例**:
```json
{
  "success": true,
  "message": "",
  "data": "ABCD"
}
```

---

### 11. 用户登出
**接口**: `GET /api/user/logout`

**描述**: 用户登出，清除会话

**请求示例**:
```
GET /api/user/logout
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

---

### 12. 删除用户账户
**接口**: `DELETE /api/user/self`

**描述**: 删除当前用户的账户

**请求头**:
```
Authorization: Bearer {access_token}
UserID: {user_id}
```

**请求示例**:
```
DELETE /api/user/self
```

**响应示例**:
```json
{
  "success": true,
  "message": ""
}
```

## 错误码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未授权（需要登录） |
| 403 | 禁止访问（权限不足） |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 常见错误信息

| 错误信息 | 说明 |
|----------|------|
| 无效的参数 | 请求参数格式错误或缺失 |
| 手机号或密码错误，或用户已被封禁 | 登录失败 |
| 手机号已存在，或已注销 | 注册时手机号已被使用 |
| 验证码错误或已过期 | 验证码无效 |
| 原密码错误 | 修改密码时原密码不正确 |
| 无权进行此操作 | 权限不足 |

## 测试数据

### 测试用户
- 手机号: 13800138001
- 密码: 12345678
- 显示名称: 测试用户

### 验证码
- 手机验证码: 1111
- 密码重置验证码: 1111

## 使用说明

1. **导入Postman集合**: 导入 `User_API_Collection.json`
2. **设置环境变量**: 导入 `User_API_Environment.json`
3. **执行数据库迁移**: 运行迁移脚本
4. **生成测试数据**: 执行 `generate_test_users.sql`
5. **开始测试**: 按顺序执行API测试

## 注意事项

1. 所有请求都需要包含 `turnstile` 参数
2. 认证接口需要有效的访问令牌和用户ID
3. 手机号必须是11位数字
4. 密码长度必须在8-20位之间
5. 验证码有效期为10分钟
6. 用户名由系统自动生成，不可修改
