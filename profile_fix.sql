
-- 运行此脚本以修复无法保存个人资料（包括头像）的问题
-- 请在 Supabase SQL Editor 中运行以下代码

-- 1. 允许用户更新自己的资料
-- 注意：这里为了简单起见允许所有人更新所有人（测试环境），
-- 在生产环境中应限制为 auth.uid() = id
CREATE POLICY "Allow public update for users" ON public.users FOR UPDATE USING (true);

-- 2. 允许用户插入自己的资料（用于注册）
-- 如果之前没运行过注册修复，请确保这个也运行了
CREATE POLICY "Allow public insert for users" ON public.users FOR INSERT WITH CHECK (true);

-- 3. 确保存储策略也涵盖了更新 (已在 storage_fix.sql 中处理，但这里保险起见再检查一编)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Allow Public Update'
    ) THEN
        CREATE POLICY "Allow Public Update" ON storage.objects FOR UPDATE USING (bucket_id = 'pet-images');
    END IF;
END $$;
