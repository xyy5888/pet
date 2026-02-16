
-- 运行此脚本以修复图片无法显示或无法上传的问题
-- 请在 Supabase SQL Editor 中运行以下代码

-- 1. 确保存储桶 (Bucket) 是公开的
UPDATE storage.buckets SET public = true WHERE id = 'pet-images';

-- 2. 允许任何人查看图片 (SELECT)
CREATE POLICY "Allow Public View" ON storage.objects
FOR SELECT USING (bucket_id = 'pet-images');

-- 3. 允许任何人上传图片 (INSERT)
CREATE POLICY "Allow Public Insert" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'pet-images');

-- 4. 允许更新和删除 (可选，为了演示方便)
CREATE POLICY "Allow Public Update" ON storage.objects
FOR UPDATE USING (bucket_id = 'pet-images');

CREATE POLICY "Allow Public Delete" ON storage.objects
FOR DELETE USING (bucket_id = 'pet-images');
