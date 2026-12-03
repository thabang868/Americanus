import {test} from 'node:test';
import assert from 'node:assert/strict';
import {api,setSessionGetter} from '../src/lib/api.js';

test('photo upload passes FormData without JSON encoding or overriding multipart boundary',async()=>{
 const previous=globalThis.fetch;let captured;
 globalThis.fetch=async(url,options)=>{captured={url,options};return {ok:true,json:async()=>({url:'photo.webp'})};};
 setSessionGetter(()=>({access_token:'test-only'}));
 try{
  const body=new FormData();body.append('file',new Blob(['sample'],{type:'image/jpeg'}),'photo.jpg');
  await api('/staff/uploads',{method:'POST',body});
  assert.equal(captured.options.body,body);
  assert.equal(captured.options.headers['Content-Type'],undefined);
  assert.equal(captured.options.headers.Authorization,'Bearer test-only');
 }finally{globalThis.fetch=previous;setSessionGetter(()=>null);}
});

test('ordinary product JSON remains encoded normally',async()=>{
 const previous=globalThis.fetch;let captured;
 globalThis.fetch=async(url,options)=>{captured=options;return {ok:true,json:async()=>({id:'new'})};};
 try{await api('/staff/products',{method:'POST',body:{name:'Shirt'}});assert.equal(captured.body,'{"name":"Shirt"}');assert.equal(captured.headers['Content-Type'],'application/json');}
 finally{globalThis.fetch=previous;}
});
