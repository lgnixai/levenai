# 开发环境配置

## 服务端口配置

- **后端端口**: 4000
- **前端开发端口**: 通常为 3000 (如果需要)

## 数据库配置

- **数据库类型**: SQLite
- **数据库文件**: `one-api.db`
- **数据库位置**: 项目根目录

## 环境变量

```bash
PORT=4000
```

## 启动命令

### 后端启动
```bash
# 开发环境
PORT=4000 go run .

# 或者设置环境变量后启动
export PORT=4000
go run .
```

### 前端启动
```bash
cd web
npm start
```

## API 测试

### 测试验证码发送

#### 注册验证码
```bash
curl -X GET "http://localhost:4000/api/phone_verification?phone=13800138000"
```

#### 登录验证码
```bash
curl -X GET "http://localhost:4000/api/phone_verification?phone=13800138001&purpose=login"
```

### 测试登录
```bash
curl -X POST "http://localhost:4000/api/user/login" \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "13800138000",
    "phone_verification_code": "123456"
  }'
```

### 测试注册
```bash
curl -X POST "http://localhost:4000/api/user/register" \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "13800138001",
    "phone_verification_code": "123456",
    "display_name": "测试用户"
  }'
```

## 数据库操作

### 查看数据库表
```bash
sqlite3 one-api.db ".tables"
```

### 查看用户表结构
```bash
sqlite3 one-api.db ".schema users"
```

### 查看用户数据
```bash
sqlite3 one-api.db "SELECT id, username, phone, display_name FROM users;"
```

## 常用调试命令

### 查看进程
```bash
ps aux | grep "one-api" | grep -v grep
```

### 查看端口占用
```bash
lsof -i :4000
```

### 停止应用
```bash
pkill -f "one-api"
```

## 项目状态

- ✅ 已移除密码验证，改为手机号验证码登录
- ✅ 数据库表结构已更新，无 password 字段
- ✅ 前端界面已更新，去掉密码输入框
- ✅ 后端 API 已更新支持手机号验证码认证

## 注意事项

1. 确保使用正确的端口 4000 进行测试
2. 数据库文件为 `one-api.db`，不是 `oneapi.db`
3. 手机号验证码功能需要配置短信服务
4. 开发环境下可能需要模拟验证码验证

## 下次开发时的快速启动

```bash
# 1. 进入项目目录
cd /Users/leven/space/lginxai/new-api

# 2. 启动后端（端口 4000）
PORT=4000 go run . &

# 3. 测试 API
curl -X GET "http://localhost:4000/api/phone_verification?phone=13800138000"
```
