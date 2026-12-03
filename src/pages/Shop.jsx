import {useCallback,useEffect,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Search,PackageOpen} from 'lucide-react';
import {api} from '../lib/api';
import ProductCard from '../components/ProductCard';

export default function Shop(){
 const [params,setParams]=useSearchParams();
 const [categories,setCategories]=useState([]),[products,setProducts]=useState([]);
 const [categoryError,setCategoryError]=useState(''),[error,setError]=useState(''),[loading,setLoading]=useState(true),[attempt,setAttempt]=useState(0),[search,setSearch]=useState(()=>params.get('q')||'');
 const q=params.get('q')||'',category=params.get('category')||'';
 const loadError=error||categoryError;
 const retry=useCallback(()=>setAttempt(n=>n+1),[]);
 useEffect(()=>{const timer=setTimeout(()=>setSearch(q),250);return()=>clearTimeout(timer);},[q]);
 useEffect(()=>{
  const controller=new AbortController();
  setCategoryError('');
  api('/categories',{signal:controller.signal}).then(setCategories).catch(e=>{if(e.name!=='AbortError')setCategoryError('The collection is temporarily unavailable. Please try again shortly.');});
  return()=>controller.abort();
 },[attempt]);
 useEffect(()=>{
  const controller=new AbortController();
  setLoading(true);setError('');
  const query=new URLSearchParams({q:search,...(category?{category}:{})});
  api('/products?'+query,{signal:controller.signal})
   .then(nextProducts=>{if(!controller.signal.aborted)setProducts(nextProducts);})
   .catch(e=>{if(e.name!=='AbortError'){setProducts([]);setError('The collection is temporarily unavailable. Please try again shortly.');}})
   .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
  return()=>controller.abort();
 },[search,category,attempt]);

 return <section className="section shop-page">
  <div className="page-heading"><span className="eyebrow">GOOD STYLE STARTS HERE</span><h1>The collection<span className="pink-dot">.</span></h1><p>Considered essentials. A little personality. All yours.</p></div>
  <div className="catalogue-tools"><div className="filter-tabs"><button className={!category?'selected':''} onClick={()=>setParams({q})}>All pieces</button>{categories.map(c=><button className={category===c.id?'selected':''} key={c.id} onClick={()=>setParams({q,category:c.id})}>{c.name}</button>)}</div><label className="search-box"><Search size={18}/><input aria-label="Search products" placeholder="Search your next favourite…" value={q} onChange={e=>setParams({q:e.target.value,...(category?{category}:{})},{replace:true})}/></label></div>
  <div className="results-caption" role="status">{loading?'Finding your favourites…':error?'We couldn’t load the collection.':`${products.length} pieces to make your own`}</div>
  {loadError?<div role="alert" className="error-box">{loadError}<button onClick={retry}>Retry</button></div>:loading?<div className="product-grid">{[1,2,3].map(n=><div key={n} className="skeleton"/>)}</div>:products.length?<div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><PackageOpen size={40} strokeWidth={1}/><h2>{q?'No matching pieces.':'Something good is coming.'}</h2><p>{q?'Try another search or explore all pieces.':'Our collection will appear here as soon as the team publishes it.'}</p><button className="button secondary" onClick={()=>setParams({})}>View all pieces</button></div>}
 </section>;
}
