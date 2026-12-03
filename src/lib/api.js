const API_BASE_URL = (import.meta.env?.VITE_API_URL || '').replace(/\/+$/, '');
let sessionGetter = () => null;
export const setSessionGetter = fn => {sessionGetter = fn;};
export async function api(path, options = {}) {
 const token = sessionGetter()?.access_token;
 const multipart = options.body instanceof FormData;
 const response = await fetch(API_BASE_URL + '/api' + path, {...options, headers:{...(!multipart?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`} : {}),...options.headers},body:options.body === undefined ? undefined : multipart ? options.body : JSON.stringify(options.body)});
 const result = await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(typeof result.detail === 'string' ? result.detail : 'Please check the form and try again.');
 return result;
}
const currencyFormatter = new Intl.NumberFormat('en-ZA',{style:'currency',currency:'ZAR'});
export const money = n => currencyFormatter.format(n);
export const date = d => d ? new Date(d).toLocaleDateString('en-ZA',{day:'numeric',month:'short',year:'numeric'}) : 'To be confirmed';
export const steps = ['Pending Approval','Approved','Preparing Order','Shipped','Out for Delivery','Delivered'];
