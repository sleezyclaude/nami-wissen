// Ins jeweilige Studio einfügen (javascript_tool). Regeln: regeln/12_kommentare.md. Erprobt 26.12.2026.
window.W=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- TikTok Studio, Seite /tiktokstudio/comment ----------
window.SC=()=>[...document.querySelectorAll('div')].find(e=>e.scrollHeight>e.clientHeight+50&&/auto|scroll/.test(getComputedStyle(e).overflowY));
window.rowOf=(u,frag)=>[...document.querySelectorAll('[data-tt="components_MessageCell_FlexColumn"]')].filter(e=>e.innerText.trim().startsWith(u)&&e.innerText.includes(frag)).sort((a,b)=>a.innerText.length-b.innerText.length)[0];
window.findRow=async(u,frag)=>{SC().scrollTop=0;await W(1200);for(let k=0;k<70;k++){const r=rowOf(u,frag);if(r)return r;SC().scrollTop+=300;await W(330)}};
window.reply=async(u,frag,text)=>{
  if([...text].length>146)return u+': zu lang';
  let r=await findRow(u,frag);if(!r)return u+': nicht gefunden';
  if(/Creator\*in/.test(r.innerText))return u+': schon beantwortet';
  const tas=()=>[...document.querySelectorAll('textarea')].filter(t=>/Kommentar antworten/.test(t.placeholder));
  const near=()=>{r=rowOf(u,frag);const a=r.getBoundingClientRect();return tas().find(t=>{const c=t.getBoundingClientRect();return c.top>=a.top&&c.top-a.bottom<60})};
  r.scrollIntoView({block:'center'});await W(400);
  if(!near()){[...rowOf(u,frag).querySelectorAll('span')].filter(e=>e.childElementCount==0&&e.textContent.trim()=='Antworten')[0].click();await W(900)}
  const ta=near();if(!ta)return u+': kein Feld';
  ta.focus();ta.select();document.execCommand('insertText',false,text);await W(1500);
  if(ta.value!==text)return u+': Text falsch: '+ta.value;
  const b=ta.closest('[data-tt="components_MessageCell_StyleOverwrite"]').querySelector('button[data-tt="components_CommentInputEditor_TUXButton"]');
  if(!b||b.disabled)return u+': kein Knopf';
  b.click();
  for(let i=0;i<12;i++){await W(400);if(document.body.innerText.includes('Kommentar veröffentlicht')){await W(3500);return u+': OK'}}
  return u+': ?';
};
window.toastWeg=async()=>{for(let i=0;i<20&&document.body.innerText.includes('Kommentar veröffentlicht');i++)await W(500)};
// Q=[['name','textstück','antwort'],...]; run(); danach log und done abfragen
window.run=async()=>{window.log=[];window.done=0;for(const q of Q){await toastWeg();let x;try{x=await reply(...q)}catch(e){x=q[0]+': Fehler '+e.message}log.push(x);if(/\?|falsch|kein Knopf/.test(x)){log.push('STOP');break}await W(7000+Math.random()*7000)}window.done=1};

// ---------- YouTube Studio, Seite /comments/inbox ----------
window.ytReply=async(u,frag,text)=>{
  const f=()=>[...document.querySelectorAll('ytcp-comment-thread')].find(e=>e.innerText.trim().startsWith('@'+u)&&e.innerText.includes(frag));
  let t=f();if(!t)return u+': nicht gefunden';
  if(t.innerText.includes('@itsnami'))return u+': schon beantwortet';
  t.scrollIntoView({block:'center'});
  const btn=n=>[...f().querySelectorAll('ytcp-button')].filter(b=>b.offsetParent&&b.innerText.trim()==n);
  btn('Antworten')[0].click();await W(1500);
  const ta=[...f().querySelectorAll('textarea')].filter(x=>x.offsetParent);if(ta.length!=1)return u+': Felder '+ta.length;
  ta[0].focus();ta[0].select();document.execCommand('insertText',false,text);await W(1500);
  if(ta[0].value!==text)return u+': Text falsch';
  let p=btn('Abbrechen')[0];while(p&&![...p.querySelectorAll('ytcp-button')].some(b=>b.innerText.trim()=='Antworten'))p=p.parentElement;
  const send=[...p.querySelectorAll('ytcp-button')].filter(b=>b.offsetParent&&b.innerText.trim()=='Antworten');if(send.length!=1)return u+': Knopf '+send.length;
  send[0].click();await W(5000);
  return u+': '+(f()&&f().innerText.includes('@itsnami')?'OK':'? im Browser prüfen');
};

// ---------- Liken und Herz (26.12.2026) ----------
// YouTube: nur klicken, wenn noch nicht aktiv. herz=true gibt zusätzlich das Herz.
window.yt=(u,frag)=>[...document.querySelectorAll('ytcp-comment-thread')].find(e=>e.innerText.trim().startsWith('@'+u)&&e.innerText.includes(frag));
window.ytLike=async(u,frag,herz)=>{
  const c=yt(u,frag)?.querySelector('ytcp-comment');if(!c)return u+': nicht gefunden';
  c.scrollIntoView({block:'center'});await W(500);
  c.querySelector('ytcp-icon-button[aria-label="Mag ich"]')?.click();await W(2000);
  if(herz){c.querySelector('ytcp-icon-button[aria-label="Herz geben"]')?.click();await W(2000)}
  return u+': '+(c.querySelector('#like-button').hasAttribute('active')?'Like':'kein Like')+(c.querySelector('[aria-label="Herz entfernen"]')?' + Herz':'');
};
// Nachfrage in einem Verlauf beantworten: u=Name, pf=Textstück des Hauptkommentars, f=Textstück der Nachfrage
window.ytSub=async(u,pf,f,text)=>{
  const T=()=>yt(u,pf);if(!T())return u+': nicht gefunden';
  T().scrollIntoView({block:'center'});
  if(T().querySelectorAll('ytcp-comment').length<2){[...T().querySelectorAll('ytcp-button,button')].find(e=>e.offsetParent&&/^\d+\s+Antwort/.test(e.innerText.trim())).click();await W(3500)}
  const c=[...T().querySelectorAll('ytcp-comment')].filter(x=>x.innerText.includes(f)).pop();if(!c)return u+': Nachfrage fehlt';
  const btn=(e,n)=>[...e.querySelectorAll('ytcp-button')].filter(b=>b.offsetParent&&b.innerText.trim()==n);
  btn(c,'Antworten')[0].click();await W(2000);
  const ta=[...T().querySelectorAll('textarea')].filter(t=>t.offsetParent);if(ta.length!=1)return u+': Felder '+ta.length;
  ta[0].focus();ta[0].select();document.execCommand('insertText',false,text);await W(1500);
  if(ta[0].value!==text)return u+': Text falsch';
  let p=btn(T(),'Abbrechen')[0];while(p&&!btn(p,'Antworten').length)p=p.parentElement;
  const s=btn(p,'Antworten');if(s.length!=1)return u+': Knopf '+s.length;
  s[0].click();await W(5000);
  return u+': '+(T().innerText.includes(text.slice(0,20))?'OK':'? im Browser prüfen');
};
// TikTok: HeartBold = offen, HeartFill = schon geliked
window.ttHerz=e=>[...e.querySelectorAll('svg')].filter(s=>s.getBoundingClientRect().width>0&&/^Heart/.test(s.parentElement.getAttribute('data-icon')||'')).map(s=>s.parentElement)[0];
window.ttLike=async(u,frag)=>{
  const r=await findRow(u,frag);if(!r)return u+': nicht gefunden';
  r.scrollIntoView({block:'center'});await W(400);
  const h=ttHerz(rowOf(u,frag));if(h?.getAttribute('data-icon')=='HeartFill')return u+': schon geliked';
  h.click();await W(2000);
  return u+': '+(ttHerz(rowOf(u,frag))?.getAttribute('data-icon')=='HeartFill'?'Like':'? prüfen');
};
