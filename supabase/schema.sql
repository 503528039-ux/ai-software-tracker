-- 创建软件状态枚举
CREATE TYPE software_status AS ENUM ('todo', 'in_progress', 'done', 'archived');

-- 创建软件表
CREATE TABLE IF NOT EXISTS softwares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  source_url TEXT,
  source_type TEXT DEFAULT 'web', -- web, shortcut, extension, bot
  status software_status DEFAULT 'todo',
  tags TEXT[] DEFAULT '{}',
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 开启实时同步
ALTER PUBLICATION supabase_realtime ADD TABLE softwares;

-- 开启 RLS
ALTER TABLE softwares ENABLE ROW LEVEL SECURITY;

-- 创建策略：用户只能查看和操作自己的数据
CREATE POLICY "Users can manage their own softwares" 
ON softwares 
FOR ALL 
USING (auth.uid() = user_id);

-- 自动更新 updated_at 的触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_softwares_updated_at
BEFORE UPDATE ON softwares
FOR EACH ROW
EXECUTE PROCEDURE update_updated_at_column();
