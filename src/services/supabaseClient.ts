import { createClient } from '@supabase/supabase-js';

// Supabase配置
const supabaseUrl = 'https://vpqgkhhccokgofvfektz.supabase.co';
const supabaseKey = 'sb_publishable_U1yN1EV325VV3xFn5Zimcw_Ionz2o-F';

// 创建Supabase客户端
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;