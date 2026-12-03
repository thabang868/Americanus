import {Suspense} from 'react';
import {Link,NavLink,Outlet,useNavigate} from 'react-router-dom';
import {ArrowUpRight,Search,ShoppingBag,UserRound,Menu,X} from 'lucide-react';
import {useState} from 'react';
import {useAuth} from '../context/Auth';
import {useCart} from '../context/Cart';
import Chat from './Chat';
export default function Layout(){
 const {profile,session,signOut}=useAuth(),{items}=useCart();const [menu,setMenu]=useState(false);const navigate=useNavigate();
 return <><div className="announcement">PERSONAL STYLE. EVERYDAY CONFIDENCE. <span>Welcome to Americanus <ArrowUpRight size={12}/></span></div>
 <header className="header"><Link className="wordmark" to="/">americanus<span>®</span></Link><nav className={menu?'open':''} onClick={()=>setMenu(false)}><NavLink to="/" end>Home</NavLink><NavLink to="/shop">The collection</NavLink><NavLink to="/tailoring">Tailoring</NavLink>{session&&<NavLink to="/orders">My orders</NavLink>}{['admin','super_admin'].includes(profile?.role)&&<NavLink to="/admin">Studio dashboard</NavLink>}</nav><div className="header-actions"><Link to="/shop" aria-label="Search collection"><Search size={20}/></Link><Link to="/cart" aria-label="Shopping bag" className="bag"><ShoppingBag size={20}/><span>{items.reduce((s,i)=>s+i.quantity,0)}</span></Link>{session?<button className="icon-button" title="Sign out" onClick={async()=>{await signOut();navigate('/');}}><UserRound size={20}/><span className="desktop-label">Sign out</span></button>:<Link to="/auth" className="account-link"><UserRound size={20}/><span className="desktop-label">Sign in</span></Link>}<button className="mobile-toggle icon-button" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main><Suspense fallback={<div className="section" role="status">Loading...</div>}><Outlet/></Suspense></main><footer><div><Link className="wordmark" to="/">americanus<span>®</span></Link><p>Everyday style, your way.</p></div><div><span className="eyebrow">EXPLORE</span><Link to="/shop">The collection</Link><Link to="/tailoring">Personal tailoring</Link></div><div><span className="eyebrow">YOUR AMERICANUS</span><Link to="/orders">Orders & delivery</Link><Link to="/auth">Your account</Link></div><div className="footer-note">Thoughtfully chosen.<br/>Made to feel like you.<p>© {new Date().getFullYear()} Americanus</p></div></footer><Chat/></>;
}
