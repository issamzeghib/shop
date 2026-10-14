const sb=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
const adminApi={
 async stats(){const [orders,products]=await Promise.all([sb.from('orders').select('*').order('created_at',{ascending:false}),sb.from('products').select('*')]);if(orders.error)throw orders.error;if(products.error)throw products.error;return {orders:orders.data,products:products.data}},
 async table(name){const {data,error}=await sb.from(name).select('*').order('created_at',{ascending:false});if(error)throw error;return data},
 async categories(){const {data,error}=await sb.from('categories').select('*').order('name');if(error)throw error;return data},
 async settings(){const {data,error}=await sb.from('settings').select('*').eq('id',1).single();if(error)throw error;return data},
 async save(table,row,id){const q=id?sb.from(table).update(row).eq('id',id):sb.from(table).insert(row);const {error}=await q;if(error)throw error},
 async remove(table,id){const {error}=await sb.from(table).delete().eq('id',id);if(error)throw error},
 async upload(file){const name=`${Date.now()}-${file.name.replace(/[^\w.-]/g,'_')}`;const {error}=await sb.storage.from('product-images').upload(name,file,{upsert:false});if(error)throw error;return sb.storage.from('product-images').getPublicUrl(name).data.publicUrl}
};
