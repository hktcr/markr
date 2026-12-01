/* MärkR lektionskort. Lokalt inlästa länkar lämnar aldrig fliken. */
(() => {
  'use strict';
  const val = document.querySelector('#lektionskort-fil');
  if (!val) return;
  const besked = document.querySelector('#lektionskort-status');
  const tom = document.querySelector('#lektionskort-tom');
  let kort = [], version = 0;
  const vikt = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const manader = ['januari','februari','mars','april','maj','juni','juli','augusti','september','oktober','november','december'];
  function datum(y,m,d) {
    const s = y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    const t = Date.parse(s+'T00:00:00Z');
    return Number.isFinite(t) && new Date(t).toISOString().slice(0,10) === s ? s : '';
  }
  function klass(s) {
    return /^(?:BJK)?([A-E][1-9])[-\s]?(\d{2})$/i.test(s.replace(/\s+/g,'')) ?
      s.toUpperCase().replace(/[\s-]/g,'').replace(/^BJK/,'').replace(/(\d\d)$/,'-$1') : '';
  }
  function fraga(s) {
    const q = vikt(s.trim());
    const iso = /\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/.exec(q);
    const num = /\b(\d{1,2})[/.](\d{1,2})(?:[/.](20\d{2}|\d{2}))?(?![\d/.])/.exec(q);
    const txt = new RegExp('\\b(\\d{1,2})\\s+('+manader.join('|')+')(?:\\s+(20\\d{2}))?\\b').exec(q);
    const idag = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Stockholm',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    const ar = idag.slice(0,4);
    let dag = iso ? datum(iso[1],iso[2],iso[3]) : num ? datum(num[3]?.length===2?'20'+num[3]:num[3]||ar,num[2],num[1]) :
      txt ? datum(txt[3]||ar,manader.indexOf(txt[2])+1,txt[1]) : /\bidag\b/.test(q) ? idag : '';
    const grupp = /\b(?:bjk\s*)?([a-e][1-9])\s*[- ]?\s*(\d{2})\b/i.exec(q);
    const k = grupp ? klass(grupp[1]+grupp[2]) : '';
    return {dag,k};
  }
  function text(s,max) { if (typeof s!=='string'||!s.trim()||s.length>max||/[\u0000-\u001f\u007f]/.test(s)) throw Error('Ogiltig text'); return s.trim(); }
  function las(raw) {
    const x = JSON.parse(raw);
    if (x?.format !== 'markr-lektionskort-1' || !Array.isArray(x.kort) || x.kort.length>500) throw Error('Fel filtyp');
    const keys = new Set();
    return x.kort.map(k => {
      const d = /^(20\d{2})-(\d\d)-(\d\d)$/.exec(k.datum);
      const dag = d && datum(...d.slice(1)), grupp = klass(text(k.klass,20));
      const tid = k.tid == null ? '' : text(k.tid,30);
      if (!dag || !grupp || !Array.isArray(k.lankar) || !k.lankar.length || k.lankar.length>30) throw Error('Ogiltigt lektionskort');
      const key = [dag,grupp,tid].join('|');
      if (keys.has(key)) throw Error('Dubbelt lektionskort');
      keys.add(key);
      return {dag,grupp,tid,titel:text(k.titel,120),lankar:k.lankar.map(l=>{
        const url = new URL(text(l.url,1800));
        if (url.protocol!=='https:' || url.username || url.password || !['publik','privat'].includes(l.atkomst)) throw Error('Ogiltig länk');
        if (l.atkomst==='privat' && !['drive.google.com','docs.google.com','chatgpt.com'].includes(url.hostname)) throw Error('Okänd privat destination');
        return {namn:text(l.namn,120),url:url.href,privat:l.atkomst==='privat'};
      })};
    });
  }
  function nod(tag,text) {
    const e=document.createElement(tag);
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function rendera(q) {
    const {dag,k}=fraga(q);
    const match=dag?kort.filter(x=>x.dag===dag&&(!k||k===x.grupp)):[];
    for(const panel of ['#lektionskort-resultat','#lektionskort-full']){
      const yta=document.querySelector(panel);
      if(!yta)continue;
      yta.replaceChildren();
      yta.hidden=!dag;
      yta.parentElement.classList.toggle('lektionskort-traff',match.length>0);
      if(!dag)continue;
      if(!match.length){
        const p=nod('p',kort.length?'Inga inlästa lektionskort för den här sökningen.':'Inget lektionsarkiv inläst. Välj din privata lektionsfil via Lektionskort i sidfoten.');
        yta.append(p);
        continue;
      }
      yta.append(nod('h2','Lektionskort · bara i den här fliken'));
      for(const x of match){
        const d=nod('details');
        d.append(nod('summary','Lektion BJK'+x.grupp+' · '+x.dag+(x.tid?' · '+x.tid:'')+' · '+x.titel));
        const ul=nod('ul');
        for(const l of x.lankar){
          const li=nod('li'), a=nod('a',l.namn), b=nod('button','Kopiera URL');
          a.href=l.url; a.target='_blank'; a.rel='noopener noreferrer';
          if(l.privat){a.className='lektion-intern';li.className='lektion-intern-rad';}
          b.type='button'; b.setAttribute('aria-label','Kopiera URL: '+l.namn);
          b.onclick=async()=>{
            try{await navigator.clipboard.writeText(l.url);b.textContent='Kopierad';}
            catch{let f=li.querySelector('input');if(!f){f=nod('input');f.value=l.url;f.readOnly=true;f.setAttribute('aria-label','Kopiera adress manuellt');li.append(f);}f.focus();f.select();}
          };
          li.append(a,nod('small',l.privat?'Privat · inloggning krävs':'Publik'),b); ul.append(li);
        }
        d.append(ul); yta.append(d);
      }
    }
  }
  const sok=document.querySelector('#sok');
  val.addEventListener('change',async()=>{
    const file=val.files?.[0]; if(!file)return;
    const n=++version;
    try{
      if(file.size>1000000)throw Error('Filen är för stor');
      const raw=await file.text();
      if(n!==version)return;
      kort=las(raw);
      besked.textContent=kort.length+' lektionskort inlästa i den här fliken. Sök på klass och datum.';
      if(!sok.value && kort.length){sok.value=kort[kort.length-1].dag;sok.dispatchEvent(new Event('input',{bubbles:true}));}
      rendera(sok.value);
    }catch{if(n===version)besked.textContent='Filen kunde inte läsas. Tidigare inlästa kort ligger kvar.';}
    finally{if(n===version)val.value='';}
  });
  tom.addEventListener('click',()=>{++version;kort=[];val.value='';besked.textContent='Inlästa lektionskort borttagna från fliken.';rendera(sok.value);});
  document.addEventListener('markr-sok',e=>rendera(e.detail));
})();
