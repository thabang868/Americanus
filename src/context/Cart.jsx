import {createContext,useContext,useState} from 'react';
const Context=createContext();
export const useCart=()=>useContext(Context);
export function CartProvider({children}){
 const [items,setItems]=useState(()=>{try{return JSON.parse(localStorage.getItem('americanus-cart')||'[]');}catch{return [];}});
 const save=next=>{setItems(next);localStorage.setItem('americanus-cart',JSON.stringify(next));};
 const add=(product,size,colour)=>{const key=[product.id,size,colour].join('|');const old=items.find(i=>i.key===key);save(old?items.map(i=>i.key===key?{...i,quantity:Math.min(99,i.quantity+1)}:i):[...items,{key,product,size,colour,quantity:1}]);};
 return <Context.Provider value={{items,add,remove:key=>save(items.filter(i=>i.key!==key)),quantity:(key,q)=>save(items.map(i=>i.key===key?{...i,quantity:Math.max(1,Math.min(99,q))}:i)),clear:()=>save([])}}>{children}</Context.Provider>;
}
