const Cart = {
  get(){try{return JSON.parse(localStorage.getItem('store_cart')||'[]')}catch{return[]}},
  save(items){localStorage.setItem('store_cart',JSON.stringify(items));this.updateCount()},
  add(product,qty=1){const items=this.get(),found=items.find(x=>x.id===product.id);found?found.quantity+=qty:items.push({id:product.id,name:product.name,price:Number(product.price),image:product.image_url,quantity:qty});this.save(items)},
  set(id,qty){const items=this.get().map(x=>x.id===id?{...x,quantity:Math.max(1,qty)}:x);this.save(items)},
  remove(id){this.save(this.get().filter(x=>x.id!==id))}, clear(){this.save([])}, total(){return this.get().reduce((n,x)=>n+x.price*x.quantity,0)},
  updateCount(){const n=this.get().reduce((a,x)=>a+x.quantity,0);document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=n)}
};
