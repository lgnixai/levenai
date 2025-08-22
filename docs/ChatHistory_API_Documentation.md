# 聊天历史API接口文档

## 📋 概述

本文档描述了聊天历史管理相关的API接口，包括聊天记录的CRUD操作、会话管理、统计查询等功能。系统支持记录用户与AI的对话内容，并提供完整的查询和管理功能。

## 🌐 基础信息

- **基础URL**: `http://localhost:3000`
- **API前缀**: `/api/chat_history`
- **内容类型**: `application/json`
- **字符编码**: `UTF-8`
- **认证方式**: Token认证（需要access_token和user_id）

## 🔧 环境变量

| 变量名 | 描述 | 示例值 |
|--------|------|--------|
| `base_url` | API基础地址 | `http://localhost:3000` |
| `access_token` | 访问令牌 | `your_access_token` |
| `user_id` | 用户ID | `1` |

## 📝 API接口详情

### 1. 创建聊天记录

**接口地址**: `POST /api/chat_history`

**功能描述**: 创建新的聊天记录

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Content-Type` | 是 | 内容类型 | `application/json` |
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `session_id` | string | 是 | 会话ID | 最大64字符 |
| `message_id` | string | 是 | 消息ID | 最大64字符 |
| `role` | string | 是 | 角色 | user/assistant/system |
| `content` | string | 是 | 消息内容 | 文本内容 |
| `model` | string | 是 | AI模型名称 | 最大50字符 |
| `tokens` | int | 否 | 消耗的token数量 | 默认0 |
| `cost` | float64 | 否 | 消耗的费用 | 默认0 |
| `channel_id` | int | 否 | 使用的通道ID | 默认0 |
| `status` | int | 否 | 状态 | 1-正常，2-错误，默认1 |
| `error_msg` | string | 否 | 错误信息 | 最大500字符 |

**请求示例**:
```json
{
  "session_id": "session_001",
  "message_id": "msg_001",
  "role": "user",
  "content": "你好，请介绍一下你自己",
  "model": "gpt-3.5-turbo",
  "tokens": 15,
  "cost": 0.0003,
  "channel_id": 1,
  "status": 1
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "聊天记录创建成功",
  "data": {
    "id": 1,
    "user_id": 1,
    "session_id": "session_001",
    "message_id": "msg_001",
    "role": "user",
    "content": "你好，请介绍一下你自己",
    "model": "gpt-3.5-turbo",
    "tokens": 15,
    "cost": 0.0003,
    "channel_id": 1,
    "status": 1,
    "error_msg": "",
    "created_time": 1704067200,
    "updated_time": 1704067200
  }
}
```

### 2. 获取聊天记录

**接口地址**: `GET /api/chat_history/{id}`

**功能描述**: 根据ID获取单条聊天记录

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `id` | int | 是 | 聊天记录ID | `1` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/1" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "session_id": "session_001",
    "message_id": "msg_001",
    "role": "user",
    "content": "你好，请介绍一下你自己",
    "model": "gpt-3.5-turbo",
    "tokens": 15,
    "cost": 0.0003,
    "channel_id": 1,
    "status": 1,
    "error_msg": "",
    "created_time": 1704067200,
    "updated_time": 1704067200
  }
}
```

### 3. 更新聊天记录

**接口地址**: `PUT /api/chat_history/{id}`

**功能描述**: 更新聊天记录内容或状态

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Content-Type` | 是 | 内容类型 | `application/json` |
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `id` | int | 是 | 聊天记录ID | `1` |

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 验证规则 |
|--------|------|------|------|----------|
| `content` | string | 否 | 消息内容 | 文本内容 |
| `status` | int | 否 | 状态 | 1-正常，2-错误 |
| `error_msg` | string | 否 | 错误信息 | 最大500字符 |

**请求示例**:
```json
{
  "content": "更新后的消息内容",
  "status": 1,
  "error_msg": ""
}
```

**响应示例**:
```json
{
  "success": true,
  "message": "聊天记录更新成功",
  "data": {
    "id": 1,
    "user_id": 1,
    "session_id": "session_001",
    "message_id": "msg_001",
    "role": "user",
    "content": "更新后的消息内容",
    "model": "gpt-3.5-turbo",
    "tokens": 15,
    "cost": 0.0003,
    "channel_id": 1,
    "status": 1,
    "error_msg": "",
    "created_time": 1704067200,
    "updated_time": 1704067201
  }
}
```

### 4. 删除聊天记录

**接口地址**: `DELETE /api/chat_history/{id}`

**功能描述**: 删除指定的聊天记录

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `id` | int | 是 | 聊天记录ID | `1` |

**请求示例**:
```bash
curl -X DELETE "http://localhost:3000/api/chat_history/1" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "message": "聊天记录删除成功"
}
```

### 5. 获取用户聊天历史

**接口地址**: `GET /api/chat_history/user/history`

**功能描述**: 获取用户的所有聊天历史记录，支持分页

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**查询参数**:

| 参数名 | 类型 | 必填 | 描述 | 默认值 | 示例值 |
|--------|------|------|------|--------|--------|
| `page` | int | 否 | 页码 | 1 | `1` |
| `page_size` | int | 否 | 每页数量 | 20 | `20` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/user/history?page=1&page_size=20" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "histories": [
      {
        "id": 1,
        "user_id": 1,
        "session_id": "session_001",
        "message_id": "msg_001",
        "role": "user",
        "content": "你好，请介绍一下你自己",
        "model": "gpt-3.5-turbo",
        "tokens": 15,
        "cost": 0.0003,
        "channel_id": 1,
        "status": 1,
        "error_msg": "",
        "created_time": 1704067200,
        "updated_time": 1704067200
      }
    ],
    "total": 1,
    "page": 1,
    "page_size": 20
  }
}
```

### 6. 获取会话历史

**接口地址**: `GET /api/chat_history/session/{session_id}`

**功能描述**: 获取指定会话的所有聊天记录

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `session_id` | string | 是 | 会话ID | `session_001` |

**查询参数**:

| 参数名 | 类型 | 必填 | 描述 | 默认值 | 示例值 |
|--------|------|------|------|--------|--------|
| `page` | int | 否 | 页码 | 1 | `1` |
| `page_size` | int | 否 | 每页数量 | 50 | `50` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/session/session_001?page=1&page_size=50" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "session_id": "session_001",
    "histories": [
      {
        "id": 1,
        "user_id": 1,
        "session_id": "session_001",
        "message_id": "msg_001",
        "role": "user",
        "content": "你好，请介绍一下你自己",
        "model": "gpt-3.5-turbo",
        "tokens": 15,
        "cost": 0.0003,
        "channel_id": 1,
        "status": 1,
        "error_msg": "",
        "created_time": 1704067200,
        "updated_time": 1704067200
      },
      {
        "id": 2,
        "user_id": 1,
        "session_id": "session_001",
        "message_id": "msg_002",
        "role": "assistant",
        "content": "你好！我是OpenAI的GPT-3.5-turbo模型...",
        "model": "gpt-3.5-turbo",
        "tokens": 45,
        "cost": 0.0009,
        "channel_id": 1,
        "status": 1,
        "error_msg": "",
        "created_time": 1704067201,
        "updated_time": 1704067201
      }
    ],
    "total": 2,
    "page": 1,
    "page_size": 50
  }
}
```

### 7. 获取用户会话列表

**接口地址**: `GET /api/chat_history/user/sessions`

**功能描述**: 获取用户的所有会话列表，包含统计信息

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**查询参数**:

| 参数名 | 类型 | 必填 | 描述 | 默认值 | 示例值 |
|--------|------|------|------|--------|--------|
| `page` | int | 否 | 页码 | 1 | `1` |
| `page_size` | int | 否 | 每页数量 | 20 | `20` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/user/sessions?page=1&page_size=20" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "sessions": [
      {
        "session_id": "session_001",
        "last_message_time": 1704067201,
        "message_count": 2,
        "last_model": "gpt-3.5-turbo",
        "total_tokens": 60,
        "total_cost": 0.0012
      }
    ],
    "total": 1,
    "page": 1,
    "page_size": 20
  }
}
```

### 8. 删除会话

**接口地址**: `DELETE /api/chat_history/session/{session_id}`

**功能描述**: 删除指定的会话及其所有聊天记录

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `session_id` | string | 是 | 会话ID | `session_001` |

**请求示例**:
```bash
curl -X DELETE "http://localhost:3000/api/chat_history/session/session_001" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "message": "会话删除成功"
}
```

### 9. 删除用户所有历史

**接口地址**: `DELETE /api/chat_history/user/all`

**功能描述**: 删除用户的所有聊天历史记录（危险操作）

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X DELETE "http://localhost:3000/api/chat_history/user/all" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "message": "所有聊天历史删除成功"
}
```

### 10. 获取用户统计

**接口地址**: `GET /api/chat_history/user/stats`

**功能描述**: 获取用户的聊天统计信息

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/user/stats" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "total_messages": 10,
    "total_sessions": 3,
    "total_tokens": 1500,
    "total_cost": 0.03,
    "used_models": 2,
    "last_chat_time": 1704067200
  }
}
```

### 11. 获取模型统计

**接口地址**: `GET /api/chat_history/user/model_stats`

**功能描述**: 获取用户各模型的使用统计

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/user/model_stats" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "model": "gpt-3.5-turbo",
      "message_count": 8,
      "total_tokens": 1200,
      "total_cost": 0.024,
      "last_used_time": 1704067200
    },
    {
      "model": "gpt-4",
      "message_count": 2,
      "total_tokens": 300,
      "total_cost": 0.006,
      "last_used_time": 1704067201
    }
  ]
}
```

### 12. 搜索聊天历史

**接口地址**: `GET /api/chat_history/search`

**功能描述**: 搜索聊天历史记录

**请求头**:

| 字段名 | 必填 | 描述 | 示例值 |
|--------|------|------|--------|
| `Authorization` | 是 | 访问令牌 | `your_access_token` |
| `New-Api-User` | 是 | 用户ID | `1` |

**查询参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例值 |
|--------|------|------|------|--------|
| `keyword` | string | 是 | 搜索关键词 | `Python` |
| `page` | int | 否 | 页码 | `1` |
| `page_size` | int | 否 | 每页数量 | `20` |

**请求示例**:
```bash
curl -X GET "http://localhost:3000/api/chat_history/search?keyword=Python&page=1&page_size=20" \
  -H "Authorization: your_access_token" \
  -H "New-Api-User: 1"
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "keyword": "Python",
    "histories": [
      {
        "id": 3,
        "user_id": 1,
        "session_id": "session_001",
        "message_id": "msg_003",
        "role": "user",
        "content": "请帮我写一个Python函数来计算斐波那契数列",
        "model": "gpt-3.5-turbo",
        "tokens": 20,
        "cost": 0.0004,
        "channel_id": 1,
        "status": 1,
        "error_msg": "",
        "created_time": 1704067202,
        "updated_time": 1704067202
      }
    ],
    "total": 1,
    "page": 1,
    "page_size": 20
  }
}
```

## 📊 数据字段说明

### 聊天记录字段

| 字段名 | 类型 | 描述 | 备注 |
|--------|------|------|------|
| `id` | int | 记录ID | 系统自动生成的主键 |
| `user_id` | int | 用户ID | 关联用户表 |
| `session_id` | string | 会话ID | 用于分组聊天记录 |
| `message_id` | string | 消息ID | 唯一标识每条消息 |
| `role` | string | 角色 | user/assistant/system |
| `content` | string | 消息内容 | 对话的具体内容 |
| `model` | string | AI模型名称 | 使用的AI模型 |
| `tokens` | int | 消耗的token数量 | 用于计费 |
| `cost` | float64 | 消耗的费用 | 实际费用 |
| `channel_id` | int | 使用的通道ID | 关联通道表 |
| `status` | int | 状态 | 1-正常，2-错误 |
| `error_msg` | string | 错误信息 | 当状态为错误时的详细信息 |
| `created_time` | int64 | 创建时间 | Unix时间戳 |
| `updated_time` | int64 | 更新时间 | Unix时间戳 |

### 会话统计字段

| 字段名 | 类型 | 描述 | 备注 |
|--------|------|------|------|
| `session_id` | string | 会话ID | 会话唯一标识 |
| `last_message_time` | int64 | 最后消息时间 | Unix时间戳 |
| `message_count` | int | 消息数量 | 该会话的消息总数 |
| `last_model` | string | 最后使用的模型 | 最近一次使用的AI模型 |
| `total_tokens` | int | 总token数 | 该会话消耗的总token |
| `total_cost` | float64 | 总费用 | 该会话的总费用 |

### 用户统计字段

| 字段名 | 类型 | 描述 | 备注 |
|--------|------|------|------|
| `total_messages` | int | 总消息数 | 用户的所有消息数量 |
| `total_sessions` | int | 总会话数 | 用户的所有会话数量 |
| `total_tokens` | int | 总token数 | 用户消耗的总token |
| `total_cost` | float64 | 总费用 | 用户的总费用 |
| `used_models` | int | 使用模型数 | 用户使用过的不同模型数量 |
| `last_chat_time` | int64 | 最后聊天时间 | 用户最后一次聊天的时间 |

## 🔐 认证机制

### Token认证
- 用于API客户端访问
- 需要两个请求头：
  - `Authorization`: 访问令牌
  - `New-Api-User`: 用户ID
- 适用于程序调用

### 权限控制
- 用户只能访问自己的聊天记录
- 所有操作都需要验证用户身份
- 支持软删除，数据不会真正删除

## ⚠️ 错误码说明

| 错误码 | 描述 | 解决方案 |
|--------|------|----------|
| 400 | 请求参数错误 | 检查请求参数格式和必填字段 |
| 401 | 认证失败 | 检查access_token和user_id |
| 403 | 权限不足 | 检查用户权限 |
| 404 | 资源不存在 | 检查请求的资源是否存在 |
| 429 | 请求过于频繁 | 降低请求频率，等待限制解除 |
| 500 | 服务器内部错误 | 联系管理员 |

## 🚀 使用流程

### 1. 创建聊天记录流程
1. 用户发送消息给AI
2. 调用创建聊天记录接口记录用户消息
3. AI返回响应
4. 调用创建聊天记录接口记录AI响应

### 2. 查询聊天历史流程
1. 获取用户的所有会话列表
2. 选择特定会话查看详细对话
3. 支持搜索特定内容

### 3. 管理聊天记录流程
1. 查看单条聊天记录详情
2. 更新聊天记录（如修正错误）
3. 删除不需要的聊天记录

## 📝 注意事项

1. **会话管理**：每个会话有唯一的session_id，用于组织相关的聊天记录
2. **角色定义**：role字段用于区分消息来源（用户、AI、系统）
3. **费用统计**：系统会记录token使用量和费用，用于计费
4. **错误处理**：当AI响应出错时，会记录错误信息
5. **数据安全**：用户只能访问自己的聊天记录
6. **软删除**：删除操作使用软删除，数据不会真正删除

## 🔧 测试建议

1. **使用Postman**：导入提供的Postman集合进行测试
2. **环境变量**：设置正确的环境变量，特别是access_token和user_id
3. **测试数据**：使用提供的测试数据进行功能验证
4. **错误处理**：测试各种错误情况，确保错误处理正确
5. **性能测试**：测试接口响应时间和并发处理能力

## 📞 技术支持

如有问题，请联系技术支持团队或查看系统日志获取详细错误信息。

