const sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
const api = {
  async products(){ const {data,error}=await sb.from('products').select('*,categories(name)').eq('is_active',true).gt('stock',0).order('created_at',{ascending:false}); if(error) throw error; return data; },
  async product(id){const {data,error}=await sb.from('products').select('*,categories(name)').eq('id',id).eq('is_active',true).gt('stock',0).single();if(error)throw error;return data;},
  async categories(){const {data,error}=await sb.from('categories').select('*').order('name');if(error)throw error;return data;},
  async settings(){const {data,error}=await sb.from('settings').select('*').eq('id',1).single();if(error)throw error;return data;},
  async createOrder(customer,items){const {data,error}=await sb.rpc('create_order',{first_name:customer.first_name,last_name:customer.last_name,phone:customer.phone,wilaya:customer.wilaya,commune:customer.commune,address:customer.address,notes:customer.notes,items});if(error)throw error;return data;}
};
