import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

async function debugDatabase() {
  console.log('=== Database Debug Report ===');

  // Final Status
  console.log('\n--- Final News Status ---');
  const { data: finalStats } = await supabase.rpc('get_news_category_stats'); // Assuming this exists or just query
  
  // Alternative query
  const { data: counts } = await supabase
    .from('news_categories')
    .select('name, slug, news(count)')
    .eq('is_active', true);

  const stats = counts?.map(c => ({
    name: c.name,
    slug: c.slug,
    count: (c.news as any)?.[0]?.count || 0
  })).filter(s => s.count > 0);

  console.table(stats);
}

debugDatabase();
