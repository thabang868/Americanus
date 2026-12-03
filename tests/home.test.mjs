import {test} from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';

await mkdir(new URL('../.test-cache/',import.meta.url),{recursive:true});
const output=fileURLToPath(new URL('../.test-cache/Home.cjs',import.meta.url));
await build({entryPoints:[fileURLToPath(new URL('../src/pages/Home.jsx',import.meta.url))],outfile:output,bundle:true,platform:'node',format:'cjs',packages:'external',jsx:'automatic',plugins:[{name:'test-auth',setup(build){
 build.onResolve({filter:/context\/Auth$/},()=>({path:'auth-test',namespace:'test'}));
 build.onLoad({filter:/.*/,namespace:'test'},()=>({contents:'export const useAuth=()=>({session:globalThis.__homeTestSession});',loader:'js'}));
}}]});
const require=createRequire(import.meta.url);
const Home=require(output).default;
function render(session){globalThis.__homeTestSession=session;return renderToStaticMarkup(React.createElement(MemoryRouter,null,React.createElement(Home)));}
test('signed-out landing page hides collection tiles and tailoring banner',()=>{
 const html=render(null);
 assert.ok(!html.includes('collection-preview'));
 assert.ok(!html.includes('tailor-banner'));
 assert.ok(html.includes('A LITTLE ABOUT US'));
 assert.ok(html.includes('Everyday style.'));
});
test('signed-in landing page retains collection tiles and tailoring banner',()=>{
 const html=render({access_token:'test-only'});
 assert.ok(html.includes('collection-preview'));
 assert.ok(html.includes('tailor-banner'));
 assert.ok(html.includes('T-shirts &amp; Golf Shirts'));
});
