import {useState} from 'react';
import {Plus,Check} from 'lucide-react';
import {useCart} from '../context/Cart';
import {money} from '../lib/api';
export default function ProductCard({product:p}){
 const {add}=useCart(),[size,setSize]=useState(p.sizes[0]||''),[colour,setColour]=useState(p.colours[0]||''),[added,setAdded]=useState(false);
 return <article className="product-card"><div className="product-image"><img src={p.image_url} alt={p.name} loading="lazy" decoding="async" width="640" height="800"/>{!p.available&&<span className="product-label">Currently unavailable</span>}</div><div className="product-details"><div className="product-title"><h3>{p.name}</h3><span>{money(p.price)}</span></div><p>{p.description}</p><div className="variant-row">{p.sizes.length>0&&<label>Size<select value={size} onChange={e=>setSize(e.target.value)}>{p.sizes.map(s=><option key={s}>{s}</option>)}</select></label>}{p.colours.length>0&&<label>Colour<select value={colour} onChange={e=>setColour(e.target.value)}>{p.colours.map(s=><option key={s}>{s}</option>)}</select></label>}</div><button disabled={!p.available} className="button secondary full" onClick={()=>{add(p,size,colour);setAdded(true);setTimeout(()=>setAdded(false),2000);}}>{added?<><Check size={16}/> Added to bag</>:<>Add to bag <Plus size={16}/></>}</button></div></article>;
}
