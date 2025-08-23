# 聊天会话和消息API文档

## 📋 概述

本文档描述了基于两表结构的聊天会话和消息管理API。系统采用分离的设计：
- **`chat_sessions`表**: 存储会话主题和元数据
- **`chat_messages`表**: 存储具体的聊天消息内容

## 🔐 认证要求

所有API都需要用户认证，请在请求头中包含：

```
Authorization: Bearer your_access_token
UserID: your_user_id
```

## 📊 数据模型

### ChatSession (会话表)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | int | 会话ID (主键) |
| user_id | int | 用户ID |
| session_id | string | 会话唯一标识 |
| topic | string | 会话主题 |
| model | string | AI模型名称 |
| total_messages | int | 消息总数 |
| total_tokens | int | 总token数 |
| total_cost | float | 总费用 |
| channel_id | int | 渠道ID |
| status | int | 状态：1-活跃, 2-已结束, 3-已删除 |
| created_time | int64 | 创建时间戳 |
| updated_time | int64 | 更新时间戳 |
| last_message_time | int64 | 最后消息时间戳 |

### ChatMessage (消息表)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | int | 消息ID (主键) |
| session_id | string | 会话ID |
| message_id | string | 消息唯一标识 |
| role | string | 角色：user, assistant, system |
| content | string | 消息内容 |
| tokens | int | token数 |
| cost | float | 费用 |
| status | int | 状态：1-正常, 2-错误 |
| error_msg | string | 错误信息 |
| created_time | int64 | 创建时间戳 |
| updated_time | int64 | 更新时间戳 |

## 🚀 API接口

### 1. 会话管理API

#### 1.1 创建会话
**POST** `/api/chat_sessions/`

**请求体:**
```json
{
    "topic": "Python编程学习",
    "model": "gpt-3.5-turbo",
    "channel_id": 1
}
```

**响应:**
```json
{
    "success": true,
    "message": "会话创建成功",
    "data": {
        "id": 1,
        "user_id": 1,
        "session_id": "uuid-session-id",
        "topic": "Python编程学习",
        "model": "gpt-3.5-turbo",
        "total_messages": 0,
        "total_tokens": 0,
        "total_cost": 0,
        "channel_id": 1,
        "status": 1,
        "created_time": 1640995200,
        "updated_time": 1640995200,
        "last_message_time": 1640995200
    }
}
```

#### 1.2 获取会话详情
**GET** `/api/chat_sessions/{session_id}`

**响应:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "user_id": 1,
        "session_id": "uuid-session-id",
        "topic": "Python编程学习",
        "model": "gpt-3.5-turbo",
        "total_messages": 4,
        "total_tokens": 200,
        "total_cost": 0.004,
        "channel_id": 1,
        "status": 1,
        "created_time": 1640995200,
        "updated_time": 1640995200,
        "last_message_time": 1640995260
    }
}
```

#### 1.3 更新会话
**PUT** `/api/chat_sessions/{session_id}`

**请求体:**
```json
{
    "topic": "Python编程进阶学习"
}
```

**响应:**
```json
{
    "success": true,
    "message": "会话更新成功",
    "data": {
        "id": 1,
        "user_id": 1,
        "session_id": "uuid-session-id",
        "topic": "Python编程进阶学习",
        "model": "gpt-3.5-turbo",
        "total_messages": 4,
        "total_tokens": 200,
        "total_cost": 0.004,
        "channel_id": 1,
        "status": 1,
        "created_time": 1640995200,
        "updated_time": 1640995260,
        "last_message_time": 1640995260
    }
}
```

#### 1.4 删除会话
**DELETE** `/api/chat_sessions/{session_id}`

**响应:**
```json
{
    "success": true,
    "message": "会话删除成功"
}
```

#### 1.5 获取用户会话列表
**GET** `/api/chat_sessions/user/sessions?page=1&size=10`

**查询参数:**
- `page`: 页码 (默认: 1)
- `size`: 每页大小 (默认: 10, 最大: 100)

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "id": 1,
                "user_id": 1,
                "session_id": "uuid-session-id",
                "topic": "Python编程学习",
                "model": "gpt-3.5-turbo",
                "total_messages": 4,
                "total_tokens": 200,
                "total_cost": 0.004,
                "channel_id": 1,
                "status": 1,
                "created_time": 1640995200,
                "updated_time": 1640995200,
                "last_message_time": 1640995260
            }
        ],
        "total": 10,
        "page": 1,
        "size": 10
    }
}
```

#### 1.6 获取用户会话统计
**GET** `/api/chat_sessions/user/stats`

**响应:**
```json
{
    "success": true,
    "data": {
        "total_sessions": 10,
        "active_sessions": 8,
        "total_messages": 150,
        "total_tokens": 5000,
        "total_cost": 0.15,
        "avg_messages_per_session": 15.0
    }
}
```

#### 1.7 获取模型使用统计
**GET** `/api/chat_sessions/user/model_stats`

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "model": "gpt-3.5-turbo",
                "session_count": 6,
                "message_count": 90,
                "token_count": 3000,
                "total_cost": 0.09
            },
            {
                "model": "gpt-4",
                "session_count": 4,
                "message_count": 60,
                "token_count": 2000,
                "total_cost": 0.06
            }
        ]
    }
}
```

#### 1.8 搜索会话
**GET** `/api/chat_sessions/search?keyword=Python&page=1&size=10`

**查询参数:**
- `keyword`: 搜索关键词
- `page`: 页码 (默认: 1)
- `size`: 每页大小 (默认: 10, 最大: 100)

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "id": 1,
                "user_id": 1,
                "session_id": "uuid-session-id",
                "topic": "Python编程学习",
                "model": "gpt-3.5-turbo",
                "total_messages": 4,
                "total_tokens": 200,
                "total_cost": 0.004,
                "channel_id": 1,
                "status": 1,
                "created_time": 1640995200,
                "updated_time": 1640995200,
                "last_message_time": 1640995260
            }
        ],
        "total": 1,
        "page": 1,
        "size": 10
    }
}
```

#### 1.9 删除用户所有会话
**DELETE** `/api/chat_sessions/user/all`

**响应:**
```json
{
    "success": true,
    "message": "所有会话删除成功"
}
```

### 2. 消息管理API

#### 2.1 创建消息
**POST** `/api/chat_messages/`

**请求体:**
```json
{
    "session_id": "uuid-session-id",
    "message_id": "uuid-message-id",
    "role": "user",
    "content": "你好，我想学习Python编程",
    "tokens": 15,
    "cost": 0.0003,
    "status": 1,
    "error_msg": ""
}
```

**响应:**
```json
{
    "success": true,
    "message": "消息创建成功",
    "data": {
        "id": 1,
        "session_id": "uuid-session-id",
        "message_id": "uuid-message-id",
        "role": "user",
        "content": "你好，我想学习Python编程",
        "tokens": 15,
        "cost": 0.0003,
        "status": 1,
        "error_msg": "",
        "created_time": 1640995200,
        "updated_time": 1640995200
    }
}
```

#### 2.2 获取消息详情
**GET** `/api/chat_messages/{message_id}`

**响应:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "session_id": "uuid-session-id",
        "message_id": "uuid-message-id",
        "role": "user",
        "content": "你好，我想学习Python编程",
        "tokens": 15,
        "cost": 0.0003,
        "status": 1,
        "error_msg": "",
        "created_time": 1640995200,
        "updated_time": 1640995200
    }
}
```

#### 2.3 更新消息
**PUT** `/api/chat_messages/{message_id}`

**请求体:**
```json
{
    "content": "你好，我想学习Python编程，请给我一些建议",
    "tokens": 20,
    "cost": 0.0004,
    "status": 1,
    "error_msg": ""
}
```

**响应:**
```json
{
    "success": true,
    "message": "消息更新成功",
    "data": {
        "id": 1,
        "session_id": "uuid-session-id",
        "message_id": "uuid-message-id",
        "role": "user",
        "content": "你好，我想学习Python编程，请给我一些建议",
        "tokens": 20,
        "cost": 0.0004,
        "status": 1,
        "error_msg": "",
        "created_time": 1640995200,
        "updated_time": 1640995260
    }
}
```

#### 2.4 删除消息
**DELETE** `/api/chat_messages/{message_id}`

**响应:**
```json
{
    "success": true,
    "message": "消息删除成功"
}
```

#### 2.5 获取会话消息列表
**GET** `/api/chat_messages/session/{session_id}?page=1&size=20`

**查询参数:**
- `page`: 页码 (默认: 1)
- `size`: 每页大小 (默认: 20, 最大: 100)

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "id": 1,
                "session_id": "uuid-session-id",
                "message_id": "uuid-message-id-1",
                "role": "user",
                "content": "你好，我想学习Python编程",
                "tokens": 15,
                "cost": 0.0003,
                "status": 1,
                "error_msg": "",
                "created_time": 1640995200,
                "updated_time": 1640995200
            },
            {
                "id": 2,
                "session_id": "uuid-session-id",
                "message_id": "uuid-message-id-2",
                "role": "assistant",
                "content": "欢迎学习Python！我建议你从以下几个方面开始...",
                "tokens": 85,
                "cost": 0.0017,
                "status": 1,
                "error_msg": "",
                "created_time": 1640995210,
                "updated_time": 1640995210
            }
        ],
        "total": 4,
        "page": 1,
        "size": 20
    }
}
```

#### 2.6 获取用户所有消息
**GET** `/api/chat_messages/user/messages?page=1&size=20`

**查询参数:**
- `page`: 页码 (默认: 1)
- `size`: 每页大小 (默认: 20, 最大: 100)

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "id": 1,
                "session_id": "uuid-session-id",
                "message_id": "uuid-message-id-1",
                "role": "user",
                "content": "你好，我想学习Python编程",
                "tokens": 15,
                "cost": 0.0003,
                "status": 1,
                "error_msg": "",
                "created_time": 1640995200,
                "updated_time": 1640995200
            }
        ],
        "total": 150,
        "page": 1,
        "size": 20
    }
}
```

#### 2.7 搜索消息
**GET** `/api/chat_messages/search?keyword=Python&page=1&size=20`

**查询参数:**
- `keyword`: 搜索关键词
- `page`: 页码 (默认: 1)
- `size`: 每页大小 (默认: 20, 最大: 100)

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "id": 1,
                "session_id": "uuid-session-id",
                "message_id": "uuid-message-id-1",
                "role": "user",
                "content": "你好，我想学习Python编程",
                "tokens": 15,
                "cost": 0.0003,
                "status": 1,
                "error_msg": "",
                "created_time": 1640995200,
                "updated_time": 1640995200
            }
        ],
        "total": 5,
        "page": 1,
        "size": 20
    }
}
```

#### 2.8 获取会话消息统计
**GET** `/api/chat_messages/session/{session_id}/stats`

**响应:**
```json
{
    "success": true,
    "data": {
        "total_messages": 4,
        "user_messages": 2,
        "assistant_messages": 2,
        "system_messages": 0,
        "total_tokens": 200,
        "total_cost": 0.004,
        "avg_tokens_per_message": 50.0
    }
}
```

#### 2.9 获取用户消息统计
**GET** `/api/chat_messages/user/stats`

**响应:**
```json
{
    "success": true,
    "data": {
        "total_messages": 150,
        "user_messages": 75,
        "assistant_messages": 75,
        "system_messages": 0,
        "total_tokens": 5000,
        "total_cost": 0.15,
        "avg_tokens_per_message": 33.33
    }
}
```

#### 2.10 获取错误消息
**GET** `/api/chat_messages/user/errors?page=1&size=20`

**查询参数:**
- `page`: 页码 (默认: 1)
- `size`: 每页大小 (默认: 20, 最大: 100)

**响应:**
```json
{
    "success": true,
    "data": {
        "data": [
            {
                "id": 3,
                "session_id": "uuid-session-id",
                "message_id": "uuid-message-id-3",
                "role": "assistant",
                "content": "",
                "tokens": 0,
                "cost": 0,
                "status": 2,
                "error_msg": "模型响应超时",
                "created_time": 1640995220,
                "updated_time": 1640995220
            }
        ],
        "total": 2,
        "page": 1,
        "size": 20
    }
}
```

## 🔧 使用示例

### 创建会话并发送消息的完整流程

```bash
# 1. 创建会话
curl -X POST "http://localhost:3000/api/chat_sessions/" \
  -H "Authorization: Bearer your_access_token" \
  -H "UserID: 1" \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Python编程学习",
    "model": "gpt-3.5-turbo",
    "channel_id": 1
  }'

# 2. 发送用户消息
curl -X POST "http://localhost:3000/api/chat_messages/" \
  -H "Authorization: Bearer your_access_token" \
  -H "UserID: 1" \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "uuid-session-id",
    "message_id": "uuid-user-message-id",
    "role": "user",
    "content": "你好，我想学习Python编程",
    "tokens": 15,
    "cost": 0.0003,
    "status": 1,
    "error_msg": ""
  }'

# 3. 发送助手回复
curl -X POST "http://localhost:3000/api/chat_messages/" \
  -H "Authorization: Bearer your_access_token" \
  -H "UserID: 1" \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "uuid-session-id",
    "message_id": "uuid-assistant-message-id",
    "role": "assistant",
    "content": "欢迎学习Python！我建议你从以下几个方面开始...",
    "tokens": 85,
    "cost": 0.0017,
    "status": 1,
    "error_msg": ""
  }'

# 4. 获取会话消息
curl -X GET "http://localhost:3000/api/chat_messages/session/uuid-session-id" \
  -H "Authorization: Bearer your_access_token" \
  -H "UserID: 1"

# 5. 获取会话统计
curl -X GET "http://localhost:3000/api/chat_sessions/uuid-session-id" \
  -H "Authorization: Bearer your_access_token" \
  -H "UserID: 1"
```

## ⚠️ 注意事项

1. **权限控制**: 用户只能访问自己的会话和消息
2. **数据一致性**: 消息的增删改会自动更新会话的统计信息
3. **分页限制**: 每页大小最大为100条记录
4. **时间戳**: 所有时间字段使用Unix时间戳格式
5. **错误处理**: 所有API都会返回统一的错误格式
6. **搜索功能**: 支持按关键词搜索会话主题和消息内容

## 🔍 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 401 | 未授权访问 |
| 403 | 无权限访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 📈 性能建议

1. **分页查询**: 对于大量数据，建议使用分页查询
2. **索引优化**: 系统已为常用查询字段创建索引
3. **缓存策略**: 对于频繁访问的会话信息，建议在客户端缓存
4. **批量操作**: 避免频繁的单条记录操作，考虑批量处理

## 🔄 数据迁移

如果您从旧版本升级，请参考迁移脚本：
- `bin/migration_v0.6-v0.7_sqlite_v2.sql`

## 📞 技术支持

如有问题，请检查：
1. 认证信息是否正确
2. 请求参数格式是否正确
3. 数据库连接是否正常
4. 用户权限是否足够


