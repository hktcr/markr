import {JSDOM} from 'jsdom';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read = n => fs.readFileSync(new URL(n,import.meta.url),'utf8');
const d = new JSDOM(read('index.html'),{url:'https://example.test/markr/',runScripts:'outside-only',pretendToBeVisual:true});
const w=d.window, $=s=>w.document.querySelector(s), all=s=>[...w.document.querySelectorAll(s)];
w.matchMedia=()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});
w.HTMLElement.prototype.scrollIntoView=()=>{};
w.HTMLCanvasElement.prototype.getContext=()=>null;
const net=[],copies=[];
w.fetch=async u=>{net.push(u);return {ok:true,text:async()=>read('bokmarken.json')}};
Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async u=>copies.push(u)}});
const frame=()=>new Promise(r=>setTimeout(r,45));
w.eval(read('lektionskort.js'));w.eval(read('app.js'));await frame();
function search(q,id='#sok') {const i=$(id);i.value=q;i.dispatchEvent(new w.Event('input',{bubbles:true}));}
const url='https://drive.google.com/file/d/fake-only/view', publicURL='https://example.test/interaktiv/';
const card=(klass,tid)=>({datum:'2026-12-01',klass,tid,titel:'Ellära',lankar:[{namn:'Publik resurs',url:publicURL,atkomst:'publik'},{namn:'Privat provlänk',url,atkomst:'privat'}]});
const data={format:'markr-lektionskort-1',kort:[card('BJKE1-25','12.55'),card('BJKD1-25','14.20'),card('BJKA1-25','08.20'),card('BJKA1-25','09.10')]};
const file=$('#lektionskort-fil');
async function load(x) {Object.defineProperty(file,'files',{configurable:true,value:[{size:1000,text:async()=>JSON.stringify(x)}]});file.dispatchEvent(new w.Event('change'));await frame();}
search('lektion BJK E1 25 2026-12-01');await frame();
assert.match($('#lektionskort-resultat').textContent,/Inget lektionsarkiv/);
assert.equal(all('a[href*="fake-only"]').length,0);
await load(data);
for (const f of ['lektion BJK E1 25 2026-12-01','BJKE1-25 1/12','E1-25 1 december 2026','1.12.26 BJK E1-25']) {
 search(f);await frame();
 assert.equal(all('#lektionskort-resultat summary').length,1,f);
 assert.match($('#lektionskort-resultat summary').textContent,/BJKE1-25/);
}
$('#lektionskort-resultat summary').click();
assert.equal($('#lektionskort-resultat details').open,true);
assert.equal($('#lektionskort-resultat .lektion-intern').href,url);
assert.equal($('#lektionskort-resultat .lektion-intern').rel,'noopener noreferrer');
$('#lektionskort-resultat .lektion-intern-rad button').click();await frame();assert.deepEqual(copies,[url]);
Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('not available');}}});
$('#lektionskort-resultat .lektion-intern-rad button').click();$('#lektionskort-resultat .lektion-intern-rad button').click();await frame();
assert.equal(all('#lektionskort-resultat .lektion-intern-rad input').length,1);
assert.equal($('#lektionskort-resultat .lektion-intern-rad input').value,url);
search('2026-12-01');await frame();assert.equal(all('#lektionskort-resultat summary').length,4);
search('A1-25 2026-12-01');await frame();assert.equal(all('#lektionskort-resultat summary').length,2);
search('E1-25 31/02/26');await frame();assert.equal($('#lektionskort-resultat').hidden,true);
$('#full-oppna').click();search('D1-25 2026-12-01','#full-sok');await frame();assert.equal(all('#lektionskort-full summary').length,1);assert.match($('#lektionskort-full summary').textContent,/BJKD1-25/);
const malformed=structuredClone(data);malformed.kort[0].lankar[0].url='javascript:alert(1)';await load(malformed);assert.match($('#lektionskort-status').textContent,/kunde inte läsas/);assert.equal(all('a[href^="javascript:"]').length,0);
const dup=structuredClone(data);dup.kort.push(dup.kort[0]);await load(dup);assert.match($('#lektionskort-status').textContent,/kunde inte läsas/);
$('#lektionskort-tom').click();assert.equal(all('a[href*="fake-only"]').length,0);
assert.ok(net.length>=1 && net.every(u=>String(u).startsWith('bokmarken.json?v=')));
assert.ok(Object.values(w.localStorage).every(v=>!v.includes('fake-only')));
d.window.close();
console.log('PASS: date/class, both views, four lesson cards, expandable, copy + fallback, private marking, malformed/duplicate rejection, memory-only, no transmission');
