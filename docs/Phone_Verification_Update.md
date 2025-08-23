# 手机号验证码登录系统更新

## 概述

本次更新将用户认证系统从传统的用户名/密码模式改为手机号+验证码模式，提高了安全性和用户体验。

## 主要变更

### 后端变更

1. **用户模型更新**
   - 删除了 `Password` 和 `OriginalPassword` 字段
   - 保留了 `Phone` 字段作为主要认证方式
   - 添加了 `PhoneVerificationCode` 临时字段用于验证

2. **登录功能重构**
   - 修改 `LoginRequest` 结构体，使用 `phone` 和 `phone_verification_code`
   - 更新 `ValidateAndFill` 方法，验证手机号和验证码
   - 删除了密码相关的验证逻辑

3. **注册功能简化**
   - 移除了密码字段的验证
   - 保留了手机号验证码验证
   - 简化了用户创建流程

4. **系统配置更新**
   - 删除了 `PasswordLoginEnabled` 和 `PasswordRegisterEnabled` 配置
   - 添加了 `PhoneVerificationEnabled` 配置

### 前端变更

1. **登录界面更新**
   - 移除了密码输入框
   - 添加了验证码输入框和发送验证码按钮
   - 删除了"忘记密码"功能

2. **注册界面更新**
   - 移除了密码和确认密码字段
   - 保留了手机号验证码验证
   - 简化了注册表单

3. **用户体验优化**
   - 添加了验证码发送功能
   - 改进了错误提示信息
   - 保持了第三方登录选项

## 数据库迁移

创建了迁移脚本 `bin/migration_remove_password.sql` 来：

1. 删除 `password` 和 `original_password` 字段
2. 确保 `phone` 字段为唯一且必填
3. 添加索引以提高查询性能

## API 变更

### 登录 API

**旧格式：**
```json
{
  "phone": "13800138000",
  "password": "password123"
}
```

**新格式：**
```json
{
  "phone": "13800138000",
  "phone_verification_code": "123456"
}
```

### 注册 API

**旧格式：**
```json
{
  "phone": "13800138000",
  "password": "password123",
  "password2": "password123",
  "display_name": "用户",
  "phone_verification_code": "123456"
}
```

**新格式：**
```json
{
  "phone": "13800138000",
  "display_name": "用户",
  "phone_verification_code": "123456"
}
```

## 部署说明

1. **数据库迁移**
   ```bash
   # 执行迁移脚本
   psql -d your_database -f bin/migration_remove_password.sql
   ```

2. **重启服务**
   ```bash
   # 重新编译并启动服务
   go build -o main .
   ./main
   ```

3. **前端部署**
   ```bash
   cd web
   npm run build
   # 部署 dist 目录到 Web 服务器
   ```

## 测试

使用提供的测试脚本验证功能：

```bash
./test_data/test_phone_login.sh
```

## 注意事项

1. **现有用户处理**：现有用户需要重新注册或联系管理员重置
2. **验证码有效期**：验证码通常有3-5分钟的有效期
3. **第三方登录**：微信、GitHub等第三方登录方式保持不变
4. **管理员账户**：系统初始化时创建的管理员账户需要重新设置

## 安全考虑

1. **验证码安全**：验证码有有效期限制，防止重放攻击
2. **手机号验证**：确保手机号的唯一性和真实性
3. **频率限制**：对验证码发送频率进行限制，防止滥用
4. **日志记录**：保留登录和注册的审计日志

## 回滚方案

如果需要回滚到密码登录系统：

1. 恢复数据库中的密码字段
2. 恢复相关的后端代码
3. 恢复前端登录界面
4. 更新系统配置

建议在完全测试新系统后再考虑回滚。
