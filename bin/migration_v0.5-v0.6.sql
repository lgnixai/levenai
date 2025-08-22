-- 更新用户表手机号字段约束
-- 将手机号字段设置为非空，并添加唯一约束

-- 先删除可能存在的重复手机号（如果有的话）
-- 注意：这个操作会删除重复的手机号记录，请在生产环境中谨慎使用
DELETE u1 FROM users u1
INNER JOIN users u2 
WHERE u1.id > u2.id 
AND u1.phone = u2.phone 
AND u1.phone != '';

-- 更新手机号字段约束
ALTER TABLE users MODIFY COLUMN phone VARCHAR(20) NOT NULL DEFAULT '';
ALTER TABLE users ADD UNIQUE INDEX idx_users_phone_unique (phone);

-- 删除之前的普通索引（如果存在）
DROP INDEX IF EXISTS idx_users_phone ON users;
