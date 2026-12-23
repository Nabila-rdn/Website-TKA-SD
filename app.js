/* Logika aplikasi. Semua data tersimpan di browser (IndexedDB), tidak ada yang dikirim ke server. */
const NAMA={indo:'Bahasa Indonesia',mtk:'Matematika',tryout:'Tryout'};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let D={materi:{indo:[],mtk:[]},sets:{}},route=['home'],Q=null,mem={};
/* penyimpanan: IndexedDB (cadangan: memori) */
const open=()=>new Promise((res,rej)=>{try{const r=indexedDB.open('tka',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>res(r.result);r.onerror=()=>rej()}catch(e){rej()}});
async function kvGet(k){try{const d=await open();return await new Promise(r=>{const q=d.transaction('s').objectStore('s').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(mem[k])})}catch(e){return mem[k]}}
async function kvSet(k,v){mem[k]=v;try{const d=await open();await new Promise(r=>{const t=d.transaction('s','readwrite');t.objectStore('s').put(v,k);t.oncomplete=r;t.onerror=r})}catch(e){}}
async function kvDel(k){delete mem[k];try{const d=await open();d.transaction('s','readwrite').objectStore('s').delete(k)}catch(e){}}
const save=()=>kvSet('data',D),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const go=r=>{route.push(r);render();scrollTo(0,0)},back=()=>{clearInterval(Q&&Q.iv);route.pop();render()};
async function pdfText(f){pdfjsLib.GlobalWorkerOptions.workerSrc='vendor/pdf.worker.min.js';
const p=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise;let out='';
for(let i=1;i<=p.numPages;i++){const c=await(await p.getPage(i)).getTextContent();let y=null,l='';
for(const it of c.items){const yy=it.transform[5];if(y!==null&&Math.abs(yy-y)>3){out+=l+'\n';l=''}l+=it.str;y=yy}out+=l+'\n'}return out}
function fixQ(ls){let nx=1;const o=[];
for(let cur of ls){for(;;){const m=cur.match(/^(?:\[(?:PGK|PG|JODOH|BS)\]\s*)?(\d+)[.)]\s/i);if(m&&+m[1]==nx)nx++;
const g=cur.search(new RegExp('[.?!"\u201d)]'+nx+'[.)]\\s+\\S'));if(g<0)break;o.push(cur.slice(0,g+1));cur=cur.slice(g+1)}o.push(cur)}
return o.flatMap(l=>l.replace(/(\s|\d)((?:L|S)\d+[.)](?:\s|$))/g,(m,a,b)=>(/\s/.test(a)?'':a)+'\n'+b).replace(/(\s|\d|[\u{1D400}-\u{1D7FF}])([A-E][.)](?:\s|$))/gu,(m,a,b)=>(/\s/.test(a)?'':a)+'\n'+b).split('\n').map(x=>x.trim()).filter(Boolean))}
function fixK(ls){let nk=1;const o=[];
for(let cur of ls){for(;;){const m=cur.match(/^(\d+)[.):]\s/);if(m&&+m[1]==nk)nk++;
const g=cur.search(new RegExp('[.?!)]'+nk+'[.):]\\s*(?:[A-E]|L\\d|[BS][,\\s])'));if(g<0)break;o.push(cur.slice(0,g+1));cur=cur.slice(g+1)}o.push(cur)}
return o}
function parse(t){t=t.replace(/(\S)(KUNCI\s+JAWABAN)/i,'$1\n$2');const ls=t.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);let ki=ls.findIndex(l=>/^kunci(\s+jawaban)?\b/i.test(l));
const sl=fixQ(ki<0?ls:ls.slice(0,ki)),kl=fixK(ki<0?[]:ls.slice(ki+1)),qs=[];let q=null,cur=null;
for(const l of sl){let m=l.match(/^(?:\[(PGK|PG|JODOH|BS)\]\s*)?(\d+)[.)]\s+(.*)/i);
if(m&&(!q||m[1]||+m[2]==q.n+1)){q={n:+m[2],tag:(m[1]||'').toUpperCase(),text:m[3],opts:[],lefts:[],stm:[]};qs.push(q);cur=q;cur.f='text';continue}
if(!q)continue;
if(m=l.match(/^L(\d+)[.)]\s*(.*)/i)){q.lefts.push(m[2]);cur=q.lefts;cur.i=q.lefts.length-1;continue}
if(m=l.match(/^S(\d+)[.)]\s*(.*)/i)){q.stm.push(m[2]);cur=q.stm;cur.i=q.stm.length-1;continue}
if(m=l.match(/^([A-E])[.)](?:\s+(.*))?$/)){q.opts.push({k:m[1],t:m[2]||''});cur=q.opts;cur.i=q.opts.length-1;continue}
if(cur===q)q.text+=' '+l;else if(cur===q.opts)q.opts[cur.i].t+=' '+l;else cur[cur.i]+=' '+l}
const K={};let e=null,inx=false,lk=0;
for(const l of kl){const m=l.match(/^(\d+)[.):]\s*(.*)/);if(m&&(!lk||+m[1]==lk+1)&&/^(?:[A-E]\b|L\d|[BS](?:\b|,))/.test(m[2])){lk=+m[1];e=K[+m[1]]={a:'',x:''};inx=false;let r=m[2];const p=r.match(/^(.*?)\s*(?:penjelasan|pembahasan)\s*:?\s*(.*)$/i);if(p){e.a=p[1];e.x=p[2];inx=true}else e.a=r;continue}
if(!e)continue;const p=l.match(/^(?:penjelasan|pembahasan)\s*:?\s*(.*)$/i);if(p){inx=true;e.x+=p[1]}else if(inx)e.x+=' '+l;else e.a+=' '+l}
return qs.map(q=>{q.t=q.tag||(q.lefts.length?'JODOH':q.stm.length?'BS':'PG');const k=K[q.n]||{a:'',x:''},a=k.a;
if(q.t=='JODOH')q.key=q.lefts.map((_,i)=>{const r=a.match(new RegExp('L?'+(i+1)+'\\s*[-=:→>]+\\s*([A-E])','i'));return r?r[1].toUpperCase():''});
else if(q.t=='BS')q.key=a.split(/[\s,;]+/).filter(Boolean).slice(0,3).map(x=>/^b/i.test(x)?'B':'S');
else if(q.t=='PGK')q.key=(a.match(/[A-E]/gi)||[]).map(x=>x.toUpperCase()).filter((v,i,r)=>r.indexOf(v)==i).sort();
else q.key=(a.match(/[A-E]/i)||[''])[0].toUpperCase();
q.lefts=q.lefts.map(x=>x.trim());q.stm=q.stm.map(x=>x.trim());q.opts.forEach(x=>x.t=x.t.trim());q.text=q.text.trim();q.exp=k.x;delete q.tag;delete q.f;return q})}

function viewList(k){const L=D.sets[k]||[],nm=k=='tryout'?'Tryout':'Latihan Soal '+NAMA[k.split('-')[0]];
$('#app').innerHTML=hdr('Soal saya')+`<div class="row opts"><label><input type="checkbox" id="aq" ${D.acakQ?'checked':''}> Acak urutan soal</label><label><input type="checkbox" id="ao" ${D.acakO?'checked':''}> Acak pilihan jawaban</label></div><p class="mu">Acak urutan bisa membuat soal yang memakai bacaan bersama jadi kurang nyambung.</p><div class="card"><b>Upload PDF soal &amp; jawaban</b>
<p class="mu">Soal otomatis dibuat dari PDF. Kunci jawaban boleh di file yang sama (setelah tulisan KUNCI JAWABAN) atau di file terpisah.</p>
<div style="margin:8px 0">PDF soal: <input type="file" id="fs" accept="application/pdf"></div><div style="margin:8px 0">PDF kunci &amp; pembahasan (opsional): <input type="file" id="fk" accept="application/pdf"></div>
<button id="gen">Generate soal</button> <span id="msg" class="mu"></span>
<details style="margin-top:10px"><summary>Format PDF yang dibaca</summary><div class="mu pre" style="margin-top:6px">Tiap soal diawali nomor: <code>1. Teks soal</code>
• Pilihan ganda: opsi <code>A. ...</code> <code>B. ...</code>
• Pilihan lebih dari satu: tulis <code>[PGK]</code> sebelum nomor, mis. <code>[PGK] 2. Soal...</code>
• Mencocokkan: pernyataan kiri <code>L1. ...</code> <code>L2. ...</code>, pilihan kanan <code>A. ...</code> <code>B. ...</code>
• Benar/Salah: teks cerita lalu <code>S1. ...</code> <code>S2. ...</code> <code>S3. ...</code>

Kunci (setelah baris KUNCI JAWABAN):
<code>1. B Penjelasan: ...</code>
<code>2. A,C Penjelasan: ...</code>
<code>3. L1-B, L2-A Penjelasan: ...</code>
<code>4. B,S,B Penjelasan: ...</code></div></details></div>
<div style="margin-top:12px">${L.length?L.map(s=>`<div class="item" data-go="quiz:${k}|${s.id}"><span>${esc(s.name)} <span class="mu">· ${s.qs.length} soal</span></span>${s.builtin?'':`<button class="d" data-del="${k}|${s.id}">Hapus</button>`}</div>`).join(''):'<p class="mu">Belum ada set soal.</p>'}</div>`;
$('#gen').onclick=async()=>{const fs=$('#fs').files[0],fk=$('#fk').files[0],m=$('#msg');if(!fs){m.textContent='Pilih PDF soal dulu.';return}
try{m.textContent='Membaca PDF…';let t=await pdfText(fs);if(fk)t+='\nKUNCI JAWABAN\n'+await pdfText(fk);
const qs=parse(t);if(!qs.length){m.textContent='Soal tidak terdeteksi. Cek format di atas.';return}
const n=(D.sets[k]||[]).length+1;(D.sets[k]=D.sets[k]||[]).push({id:uid(),name:(k=='tryout'?'Tryout ':'Latihan Soal '+NAMA[k.split('-')[0]]+' ')+n,qs});await save();render()}catch(e){m.textContent='Gagal membaca PDF (pastikan teksnya bisa diseleksi, bukan hasil scan).'}}}
async function delSet(k,id){if((D.sets[k]||[]).some(x=>x.id==id&&x.builtin))return;if(!confirm('Hapus set ini?'))return;D.sets[k]=D.sets[k].filter(s=>s.id!=id);await save();render()}
/* ===== Kerjakan soal ===== */
function viewQuiz(r){const[k,id]=r.split('|'),s=getSet(k,id);
if(!Q||Q.id!=id)Q=newQ(id,k,prep(s));
draw()}
function draw(){const{s,done,res}=Q,sc=score();
$('#app').innerHTML=hdr(esc(s.name))+`<div class="bar row sp"><div><span class="mu">Sisa waktu</span><div class="time" id="tm">${fmt(Q.left)}</div></div>
${done?'':`<div class="row">Menit: <input type="number" id="mn" min="1" value="${Q.mn||Math.max(10,Math.ceil(Q.s.qs.length*.9))}"><button class="g" data-do="tstart">${Q.iv?'Reset':'Mulai'}</button></div>`}
<button data-do="${done?'redraw':'submit'}" ${done?'style="display:none"':''}>Kirim jawaban</button></div>
${done?`<div class="card"><h2>Jawaban terkirim </h2><div class="stat"><div style="background:var(--okb);color:var(--ok)">${sc.ok}<br><small>Benar</small></div><div style="background:var(--nob);color:var(--no)">${sc.no}<br><small>Salah</small></div></div><p>Nilai: <b>${Math.round(sc.ok/s.qs.length*100)}</b> / 100</p>${res?'':'<button data-do="showres">Lihat hasil</button>'}${sc.no?' <button class="g" data-do="retry">Ulangi yang salah</button>':''} <button class="g" data-do="finish">Selesai</button></div>`:''}
${s.qs.map((q,i)=>qH(q,i)).join('')}`;
document.querySelectorAll('[data-a]').forEach(el=>el.onchange=ev=>setA(el));lines()}
const fmt=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
function tStart(){clearInterval(Q.iv);Q.mn=+$('#mn').value||30;Q.left=Q.mn*60;Q.iv=setInterval(()=>{Q.left--;const t=$('#tm');if(t)t.textContent=fmt(Q.left);if(Q.left<=0){clearInterval(Q.iv);Q.iv=null;submitQ(true)}},1000);$('#tm').textContent=fmt(Q.left)}
function setA(el){const[i,j]=el.dataset.a.split('.'),q=Q.s.qs[i],a=Q.ans;
if(q.t=='PG')a[i]=el.value;else if(q.t=='PGK'){const v=a[i];el.checked?v.push(el.value):a[i]=v.filter(x=>x!=el.value)}else a[i][+j]=el.value}
function ok(q,a){const k=q.key;if(q.t=='PG')return a&&a==k;if(q.t=='PGK')return k.length&&[...a].sort().join()==k.join();return k.length&&k.every((x,i)=>x&&a[i]==x)}
function score(){let o=0;if(!Q)return{ok:0,no:0};Q.s.qs.forEach((q,i)=>{if(ok(q,Q.ans[i]))o++});return{ok:o,no:Q.s.qs.length-o}}
function submitQ(auto){if(Q.done)return;if(!auto&&!confirm('Kirim jawaban sekarang?'))return;clearInterval(Q.iv);Q.iv=null;Q.done=true;logHist();draw();scrollTo(0,0)}
function ansTxt(q,a){return q.t=='JODOH'?q.lefts.map((_,i)=>`L${i+1}→${a[i]||'-'}`).join(', '):q.t=='BS'?a.map(x=>x||'-').join(', '):q.t=='PGK'?(a.join(', ')||'-'):(a||'-')}
function qH(q,i){const A=Q.ans[i],d=Q.done,r=Q.res,c=r?(ok(q,A)?'ok':'no'):'',dis=d?'disabled':'';
const lbl={PG:'Pilihan ganda',PGK:'Pilih lebih dari satu jawaban',JODOH:'Mencocokkan jawaban',BS:'Benar / Salah'}[q.t];let b='';
if(q.t=='PG'||q.t=='PGK')b=q.opts.map(o=>`<label class="opt"><input type="${q.t=='PG'?'radio':'checkbox'}" name="q${i}" value="${o.k}" data-a="${i}.0" ${(q.t=='PG'?A==o.k:A.includes(o.k))?'checked':''} ${dis}><span><b>${o.k}.</b> ${esc(o.t)}</span></label>`).join('');
else if(q.t=='JODOH'){const sl=(Q.sel||{})[i];b=`<p class="mu">Ketuk item di kiri, lalu pasangannya di kanan. Ketuk pasangan yang sudah terhubung untuk melepasnya.</p><div class="match" data-m="${i}"><svg class="mlines" aria-hidden="true"></svg><div class="mcol">${q.lefts.map((l,j)=>`<button class="mi${A[j]?' on':''}${sl===j?' sel':''}" data-ml="${i}.${j}" ${dis}><span class="mt">${j+1}. ${esc(l)}</span><i class="dot"></i></button>`).join('')}</div><div class="mcol">${q.opts.map((o,k)=>`<button class="mi${A.includes(o.k)?' on':''}" data-mr="${i}.${k}" data-k="${o.k}" ${dis}><i class="dot"></i><span class="mt"><b>${o.k}.</b> ${esc(o.t)}</span></button>`).join('')}</div></div>`}
else b=q.stm.map((l,j)=>`<div style="margin:8px 0">${esc(l)}<div class="row">${['B','S'].map(v=>`<label class="opt" style="margin:4px 0"><input type="radio" name="q${i}_${j}" value="${v}" data-a="${i}.${j}" ${A[j]==v?'checked':''} ${dis}>${v=='B'?'Benar':'Salah'}</label>`).join('')}</div></div>`).join('');
let ex='';if(r){const good=ok(q,A);ex=`<div class="exp"><b style="color:var(--${good?'ok':'no'})">${good?'Benar':'Salah'}</b> · Jawabanmu: ${esc(ansTxt(q,A))}<br>Jawaban benar: <b>${esc(ansTxt(q,q.key))}</b>${q.exp?`<br><span class="pre">${esc(q.exp)}</span>`:'<br><span class="mu">(Penjelasan belum ada di PDF)</span>'}</div>`}
return `<div class="card q ${c}" data-qi="${i}"><span class="tag">${lbl}</span><div class="pre"><b>${i+1}.</b> ${esc(q.text)}</div>${q.fig||''}${b}${ex}</div>`}


const fm=s=>esc(s).split('**').map((x,i)=>i%2?'<b>'+x+'</b>':x).join('');
function mk(t){return t.split('\n').map(l=>{l=l.trim();if(!l)return'';const c=l[0],r=l.slice(1).trim();
 if(c=='#')return `<h3>${esc(r)}</h3>`;
 if(c=='-')return `<div class="li">${fm(r)}</div>`;
 if(c=='>')return `<div class="note">${fm(r)}</div>`;
 if(c=='?'){const[q,a,e]=r.split('||');return `<div class="eg"><b>Contoh soal</b><div class="pre">${fm(q.replace(/\\n/g,'\n'))}</div><details><summary>Lihat jawaban</summary><b>Jawaban: ${esc(a)}</b><br>${fm(e)}</details></div>`}
 return `<p>${fm(l)}</p>`}).join('')}
const _mk=mk;
mk=function(t){let o='',b=[];for(const l of t.split('\n')){if(l[0]=='@'){o+=_mk(b.join('\n'));b=[];o+=`<div class='fig'>${FIG[l.slice(1).trim()]}</div>`}else b.push(l)}return o+_mk(b.join('\n'))};
function mergeB(){D.sets=D.sets||{};for(const k in PK){D.sets[k]=[...PK[k].map((x,i)=>({id:'b-'+k+'-'+i,name:x.n,builtin:1,qs:x.p.flatMap(parse)})),...(D.sets[k]||[]).filter(s=>!s.builtin)]}}

const hdr=t=>`<nav class="crumbs"><button class="link" data-do="back">← Kembali</button><button class="link" data-do="home">Beranda</button></nav><h2>${t}</h2>`;
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/==(.+?)==/g,'<mark>$1</mark>');
const ico=n=>`<span class="ico">${ICON[n]||ICON.kata}</span>`;
const hc=(go,cls,ic,t,sub)=>`<button class="hc ${cls}" data-go="${go}">${ico(ic)}<span class="hct">${t}<small>${sub}</small></span></button>`;
const GC={};
function getSet(k,id){if(k=='gen'){if(!GC[id])GC[id]=GEN.buildById(id);return GC[id]}return(D.sets[k]||[]).find(x=>x.id==id)}
function render(){const r=route[route.length-1],a=$('#app');
if(r=='home')a.innerHTML=`<header class="mast"><p class="eyebrow">Persiapan TKA SD/MI 2026</p><h1>Belajar TKA</h1><p class="lede">Belajar lewat kartu bergambar, latihan bertingkat, dan tryout lengkap dengan timer, pembahasan, dan riwayat nilai.</p></header><div class="hgrid">${hc('mh','c-materi','baca','Materi','Kartu belajar bergambar')}${hc('th','c-try','jam','Tryout','3 tingkat, 10 paket tiap pilihan')}${hc('hist','c-hist','batang','Riwayat nilai','Pantau perkembanganmu')}${hc('list:tryout','c-mine','pensil','Soal saya','Upload PDF soal sendiri')}${hc('data','c-data','cek','Cadangan data','Simpan dan pindahkan data')}</div>`;
else if(r=='mh')viewMH();else if(r.startsWith('bab:'))viewBab(r.slice(4));else if(r.startsWith('read:'))viewRead(r.slice(5));
else if(r=='th')viewTH();else if(r.startsWith('tl:'))viewTL(r.slice(3));else if(r=='hist')viewHist();else if(r=='data')viewData();
else if(r.startsWith('list:'))viewList(r.slice(5));else if(r.startsWith('quiz:'))viewQuiz(r.slice(5))}
function viewMH(){const sec=s=>`<h3 class="sec">${NAMA[s]}</h3><div class="bgrid">${MATERI[s].map((b,ci)=>`<button class="bc ${s}" data-go="bab:${s}|${ci}">${ico(b.ic)}<span><b>${esc(b.t)}</b><small>${b.sub.length} materi · 3 latihan</small></span></button>`).join('')}</div>`;$('#app').innerHTML=hdr('Materi')+sec('indo')+sec('mtk')}
function viewBab(r){const[s,ci]=r.split('|'),b=MATERI[s][+ci];$('#app').innerHTML=hdr(esc(b.t))+`<p class="mu">${NAMA[s]}</p><h3 class="sec">Materi</h3><div class="sgrid">${b.sub.map((x,si)=>`<button class="sc" style="--d:${si*70}ms" data-go="read:${s}|${ci}|${si}">${ico(x.ic)}<b>${esc(x.t)}</b><small>${x.cards.length} kartu</small></button>`).join('')}</div><h3 class="sec">Latihan soal bab ini</h3><div class="lgrid">${[1,2,3].map(l=>`<button class="lc lv${l}" data-go="quiz:gen|L-${s}-${ci}-${l}"><b>${LV[l].n}</b><span>${LV[l].c}</span><small>10 soal</small></button>`).join('')}</div>`}
function cardH(c,i){const d=`style="--d:${Math.min(i,4)*90}ms"`,h=t=>t?`<h3>${esc(t)}</h3>`:'';
if(c.k=='def')return`<section class="mc def" ${d}>${h(c.h||'Kenalan dulu')}<p>${md(c.p)}</p></section>`;
if(c.k=='ex')return`<section class="mc ex" ${d}>${h(c.h||'Contoh')}${c.l.map(x=>`<p>${md(x)}</p>`).join('')}</section>`;
if(c.k=='steps')return`<section class="mc st" ${d}>${h(c.h||'Langkah-langkah')}<ol>${c.l.map(x=>`<li>${md(x)}</li>`).join('')}</ol></section>`;
if(c.k=='work')return`<section class="mc wk" ${d}><b class="tg">Contoh dikerjakan</b>${h(c.h)}<p class="soal">${md(c.soal)}</p><ol>${c.s.map(([j,isi,f])=>`<li><b>${md(j)}</b>${[].concat(isi).map(x=>`<p>${md(x)}</p>`).join('')}${f?`<div class="gbr">${FIG[f]}</div>`:''}</li>`).join('')}</ol>${c.hasil?`<p class="hasil">${md(c.hasil)}</p>`:''}</section>`;
if(c.k=='tip')return`<section class="mc tip" ${d}><b class="tg">Ingat!</b><p>${md(c.p)}</p></section>`;
if(c.k=='cmp')return`<section class="mc cm" ${d}>${h(c.h)}<div class="flips">${[c.a,c.b].map(x=>`<button class="flipc" data-flip><span class="ff"><b>${esc(x[0])}</b><small>ketuk untuk membalik</small></span><span class="fb">${md(x[1])}</span></button>`).join('')}</div></section>`;
if(c.k=='fig')return`<section class="mc fg2" ${d}>${h(c.h)}${FIG[c.f]||''}</section>`;
return`<section class="mc qz" ${d}><b class="tg">Coba tebak</b><p>${md(c.q)}</p><div class="qo">${c.o.map((o,j)=>`<button class="g" data-qz="${j}" data-ans="${c.a}">${esc(o)}</button>`).join('')}</div><p class="qe" hidden>${md(c.e)}</p></section>`}
function viewRead(r){const[s,ci,si]=r.split('|'),b=MATERI[s][+ci],x=b.sub[+si],n=b.sub.length;$('#app').innerHTML=hdr(esc(x.t))+`<p class="mu">${esc(b.t)} · ${NAMA[s]}</p><div class="cards">${x.cards.map(cardH).join('')}</div><div class="row sp pager">${+si>0?`<button class="g" data-do="prev">← Sebelumnya</button>`:'<span></span>'}${+si<n-1?`<button data-do="next">Berikutnya →</button>`:`<button data-go="quiz:gen|L-${s}-${ci}-1">Coba latihan</button>`}</div>`}
function nav(d){const[s,ci,si]=route[route.length-1].slice(5).split('|'),n=+si+d;if(n<0||n>=MATERI[s][+ci].sub.length)return;route[route.length-1]=`read:${s}|${ci}|${n}`;render();scrollTo(0,0)}
function viewTH(){$('#app').innerHTML=hdr('Tryout')+`<p class="mu">Pilih tingkat dan pelajaran. Tiap pilihan punya 10 paket: 3 paket berisi 35 soal dan 7 paket berisi 50 soal.</p>`+[1,2,3].map(l=>`<section class="tl lv${l}"><div><h3>${LV[l].n}</h3><span class="pill">${LV[l].c}</span></div><div class="row">${['mtk','indo','camp'].map(s=>`<button class="g" data-go="tl:${l}|${s}">${SUBN[s]}</button>`).join('')}</div></section>`).join('')+`<p class="mu">Soal dibuat otomatis dengan angka dan contoh yang berbeda, jadi bentuk soal yang sama bisa muncul lagi di paket lain.</p>`}
function viewTL(r){const[l,s]=r.split('|');$('#app').innerHTML=hdr(`${SUBN[s]} · ${LV[l].n}`)+`<p class="mu">${LV[l].c}</p><div class="tlist">${Array.from({length:10},(_,i)=>{const no=i+1,n=no<=3?35:50,nm=tname(+l,s,no),h=(D.hist||[]).filter(x=>x.name==nm),best=h.length?Math.max(...h.map(x=>Math.round(x.ok/x.n*100))):null;return`<button class="item tk" data-go="quiz:gen|T-${l}-${s}-${no}"><span>Tryout ${no}<small class="mu"> · ${n} soal</small></span><span class="mu">${best==null?'Belum dikerjakan':'Nilai terbaik '+best}</span></button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const f=e.target.closest('[data-flip]');if(f){f.classList.toggle('on');return}
 const q=e.target.closest('[data-qz]');if(q&&!q.closest('.qz.done')){const box=q.closest('.qz'),ok=q.dataset.qz==q.dataset.ans;box.classList.add('done');q.classList.add(ok?'right':'wrong');box.querySelector(`[data-qz="${q.dataset.ans}"]`).classList.add('right');const t=box.querySelector('.qe');t.hidden=false;t.dataset.r=ok?'1':'0'}});
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('tka-theme',t)}catch(e){}$('#theme').textContent=t=='dark'?'Mode terang':'Mode gelap'}
let th;try{th=localStorage.getItem('tka-theme')}catch(e){}
setTheme(th||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
/* Semua klik lewat satu pintu ini (tanpa onclick di HTML, supaya CSP bisa ketat) */
const ACT={back,home:()=>{route=['home'];render()},prev:()=>nav(-1),next:()=>nav(1),tstart:()=>tStart(),submit:()=>submitQ(),redraw:()=>draw(),
 showres:()=>{Q.res=true;draw()},finish:()=>{Q=null;back()},theme:()=>setTheme(document.documentElement.dataset.theme=='dark'?'light':'dark')};
document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-del],[data-do]');if(!t)return;
 if(t.dataset.go)go(t.dataset.go);else if(t.dataset.del){const[k,id]=t.dataset.del.split('|');delSet(k,id)}else ACT[t.dataset.do]&&ACT[t.dataset.do]()});


/* ===== Fitur tambahan: acak, ulang soal salah, riwayat, cadangan, PWA ===== */
const rnd=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function prep(s){if(!D.acakQ&&!D.acakO)return s;let qs=s.qs.map(q=>JSON.parse(JSON.stringify(q)));
 if(D.acakO)qs.forEach(q=>{if(q.t!='PG'&&q.t!='PGK')return;const m={};q.opts=rnd(q.opts).map((o,i)=>{m[o.k]='ABCDE'[i];return{k:'ABCDE'[i],t:o.t}});q.key=q.t=='PG'?(m[q.key]||q.key):(q.key||[]).map(x=>m[x]||x).sort()});
 if(D.acakQ)qs=rnd(qs);return{...s,qs}}
const newQ=(id,k,s)=>({id,k,s,ans:s.qs.map(q=>q.t=='PGK'?[]:q.t=='BS'?['','','']:q.t=='JODOH'?q.lefts.map(()=>''):''),done:false,res:false,left:0,iv:null});
function logHist(){const c=score();D.hist=[...(D.hist||[]),{t:Date.now(),name:Q.s.name,ok:c.ok,n:Q.s.qs.length}].slice(-200);save()}
function viewHist(){const H=[...(D.hist||[])].reverse(),av=H.length?Math.round(H.reduce((a,x)=>a+x.ok/x.n*100,0)/H.length):0;
 $('#app').innerHTML=hdr('Riwayat nilai')+(H.length?`<div class="stat"><div>${H.length}<br><small>Kali latihan</small></div><div>${av}<br><small>Rata-rata nilai</small></div></div>`+H.map(x=>`<div class="item"><span>${esc(x.name)}<br><span class="mu">${new Date(x.t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})} · ${x.ok} dari ${x.n} benar</span></span><b class="sc">${Math.round(x.ok/x.n*100)}</b></div>`).join('')+`<p><button class="d" data-do="clearhist">Hapus riwayat</button></p>`:'<p class="mu">Belum ada riwayat. Selesaikan satu latihan dulu.</p>')}
function viewData(){$('#app').innerHTML=hdr('Cadangan data')+`<div class="card"><b>Ekspor</b><p class="mu">Simpan set soal hasil upload dan riwayat nilai ke satu file .json.</p><button data-do="export">Simpan ke file</button></div><div class="card"><b>Impor</b><p class="mu">Muat file cadangan. Data yang sudah ada tidak ditimpa.</p><input type="file" id="imp" accept=".json,application/json"><p id="imsg" class="mu"></p></div>`;
 $('#imp').onchange=async e=>{const m=$('#imsg');try{const f=e.target.files[0];if(!f||f.size>2e7)throw 0;const r=importData(JSON.parse(await f.text()));await save();m.textContent=r.s+r.h?'Berhasil: '+r.s+' set soal dan '+r.h+' riwayat ditambahkan.':'Tidak ada data baru yang bisa ditambahkan.'}catch(x){m.textContent='File tidak valid.'}}}
const str=x=>typeof x=='string'&&x.length<500,okQ=q=>q&&['PG','PGK','JODOH','BS'].includes(q.t)&&typeof q.text=='string'&&[q.opts,q.lefts,q.stm].every(Array.isArray)&&q.opts.every(o=>o&&str(o.k)&&typeof o.t=='string')&&q.lefts.every(x=>typeof x=='string')&&q.stm.every(x=>typeof x=='string')&&q.key!=null&&(q.exp==null||typeof q.exp=='string');
function importData(j){let s=0,h=0;D.sets=D.sets||{};
 for(const k of ['indo','mtk','tryout']){const L=D.sets[k]=D.sets[k]||[],src=j&&j.sets&&j.sets[k];if(!Array.isArray(src))continue;
  for(const x of src){if(!x||!str(x.id)||!str(x.name)||!Array.isArray(x.qs)||!x.qs.length||!x.qs.every(okQ)||L.some(y=>y.id==x.id))continue;L.push({id:x.id,name:x.name,qs:x.qs});s++}}
 D.hist=D.hist||[];for(const x of (j&&Array.isArray(j.hist)?j.hist:[])){if(x&&Number.isFinite(x.t)&&str(x.name)&&Number.isInteger(x.ok)&&Number.isInteger(x.n)&&x.n>0&&!D.hist.some(y=>y.t==x.t&&y.name==x.name)){D.hist.push({t:x.t,name:x.name,ok:x.ok,n:x.n});h++}}
 D.hist.sort((a,b)=>a.t-b.t);return{s,h}}
Object.assign(ACT,{
 retry:()=>{const w=Q.s.qs.filter((q,i)=>!ok(q,Q.ans[i]));if(!w.length)return;Q=newQ(Q.id,Q.k,{...Q.s,name:Q.s.name.replace(/ · ulang.*$/,'')+' · ulang soal salah',qs:w});draw();scrollTo(0,0)},
 clearhist:()=>{if(confirm('Hapus semua riwayat nilai?')){D.hist=[];save();render()}},
 export:()=>{const sets={};for(const k in D.sets||{}){const u=D.sets[k].filter(x=>!x.builtin);if(u.length)sets[k]=u}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({v:1,sets,hist:D.hist||[]})],{type:'application/json'}));a.download='cadangan-belajar-tka-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1e4)}});
document.addEventListener('change',e=>{if(e.target.id=='aq'){D.acakQ=e.target.checked;save()}if(e.target.id=='ao'){D.acakO=e.target.checked;save()}});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));


/* ===== Menjodohkan: ketuk kiri lalu kanan, garis penghubung ===== */
function lines(){if(!Q)return;document.querySelectorAll('.match').forEach(m=>{const sv=m.querySelector('svg'),i=+m.dataset.m,q=Q.s.qs[i],a=Q.ans[i],r=m.getBoundingClientRect();sv.textContent='';
 q.lefts.forEach((_,j)=>{const k=a[j];if(!k)return;const L=m.querySelector(`[data-ml="${i}.${j}"] .dot`),R=m.querySelector(`[data-k="${k}"] .dot`);if(!L||!R)return;
  const p=L.getBoundingClientRect(),n=R.getBoundingClientRect(),l=document.createElementNS('http://www.w3.org/2000/svg','line');
  l.setAttribute('x1',p.left+p.width/2-r.left);l.setAttribute('y1',p.top+p.height/2-r.top);l.setAttribute('x2',n.left+n.width/2-r.left);l.setAttribute('y2',n.top+n.height/2-r.top);
  l.setAttribute('class','ml'+(Q.res?(q.key[j]==k?' ok':' no'):''));sv.append(l)})})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-ml],[data-mr]');if(!t||!Q||Q.done)return;
 const left=t.dataset.ml!=null,[i,j]=(left?t.dataset.ml:t.dataset.mr).split('.').map(Number),a=Q.ans[i];Q.sel=Q.sel||{};
 if(left)Q.sel[i]=Q.sel[i]===j?null:j;
 else{const k=Q.s.qs[i].opts[j].k,s=Q.sel[i];
  if(s!=null){a.forEach((v,x)=>{if(v==k)a[x]=''});a[s]=k;Q.sel[i]=null}
  else{const x=a.indexOf(k);if(x>=0)a[x]=''}}
 document.querySelector(`[data-qi="${i}"]`).outerHTML=qH(Q.s.qs[i],i);lines()});
addEventListener('resize',lines);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(lines);

(async()=>{const d=await kvGet('data');if(d)D=d;D.materi=D.materi||{indo:[],mtk:[]};D.hist=D.hist||[];for(const k in D.sets)D.sets[k]=(D.sets[k]||[]).filter(x=>!x.builtin);render();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}})();
