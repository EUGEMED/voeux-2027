// Modifiez les titres et les prières ici
const F=[
['Maman','🌹','#ff9ec0','Maman, toi qui nous as portés et tant donné, que Dieu te comble de santé, de paix et de longs jours. Que tes prières pour nous soient exaucées et que ton sourire ne s’éteigne jamais. Amen.'],
['Papa','🌟','#8fc7ff','Papa, notre pilier, que Dieu renouvelle tes forces et protège tes pas. Qu’il récompense tes sacrifices et t’accorde le repos du cœur, la santé et la fierté de voir grandir les tiens. Amen.'],
['Mes grands frères','🛡️','#7ee8b5','Mes grands frères, que cette année vous ouvre des portes. Que vos projets réussissent, que vos efforts portent leurs fruits et que la sagesse guide vos choix. Restons toujours solidaires. Amen.'],
['Ma grande sœur et ses enfants','🌻','#ffb86b','Grande sœur, que Dieu te donne force et douceur dans ton foyer. Qu’il protège tes enfants, éclaire leur intelligence et les fasse grandir en santé, pour ta plus grande joie. Amen.'],
['Ma petite sœur','🦋','#c9a7ff','Petite sœur, que ton année soit pleine de réussite et de beaux commencements. Que Dieu te préserve, guide tes rêves et te garde confiante et rayonnante. Amen.']];
document.documentElement.classList.add('js');
document.getElementById('famille').innerHTML=F.map(([n,i,c,t])=>`<section style="--c:${c}"><h2>${n}</h2><div class="carte"><div class="lanterne">${i}</div><p>${t}</p><button>Recevoir ma lumière</button></div></section>`).join('');
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('vu')),{threshold:.2});
document.querySelectorAll('section').forEach(s=>io.observe(s));
const cv=document.querySelector('canvas'),x=cv.getContext('2d'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=['#ffd37a','#ff9ec0','#8fc7ff','#7ee8b5','#c9a7ff','#ffffff'],hasard=a=>a[Math.random()*a.length|0];
let W,H,P=[],R=[],S=[],debut=0,avant=0;
function taille(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
addEventListener('resize',taille);taille();
const E=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()*6]);
function etoile(px,py,r,c,a){x.globalAlpha=a;x.fillStyle=c;x.beginPath();
for(let i=0;i<8;i++){const g=i*Math.PI/4,d=i%2?r*.28:r;x.lineTo(px+Math.cos(g)*d,py+Math.sin(g)*d)}x.fill()}
function eclat(px,py,c){if(calme)return;for(let i=0;i<110;i++){const g=Math.random()*6.283,v=i%3?3+Math.random()*3:1+Math.random()*2;
P.push({x:px,y:py,dx:Math.cos(g)*v,dy:Math.sin(g)*v,c:i%6?c:'#fff',l:1,u:.008+Math.random()*.008})}}
function cibles(){const o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d'),f=Math.min(W*.38,H*.3,300);
g.font=`700 ${f}px Fraunces,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('2027',W/2,H*.45);
const d=g.getImageData(0,0,o.width,o.height).data,pas=Math.max(4,Math.round(f/30)),L=[];
for(let j=0;j<o.height;j+=pas)for(let i=0;i<o.width;i+=pas)if(d[(j*o.width+i)*4+3]>128)L.push([i,j,pas]);return L}
function feu(){debut=performance.now();P=[];R=[];
S=cibles().map(([tx,ty,pas])=>({tx,ty,pas,sx:Math.random()*W,sy:Math.random()*H*.8,r:Math.random()*.9,p:Math.random()*6,c:Math.random()<.7?'#ffd37a':'#fff6e4'}));
if(!calme)for(let i=0;i<9;i++)setTimeout(()=>R.push({x:W*(.12+Math.random()*.76),y:H,ty:H*(.12+Math.random()*.4),c:C[i%6]}),i*330)}
function dessine(t){const k=Math.min((t-avant)/16.7,3)||1;avant=t;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
const s=debut?(performance.now()-debut)/1000:99,fin=Math.max(0,Math.min(1,(9.5-s)/1.2));
if(s<9.5){x.globalAlpha=Math.min(s,1)*fin*.88;x.fillStyle='#050820';x.fillRect(0,0,W,H)}
E.forEach(([a,b,p])=>etoile(a*W,b*H,2.5,'#fff',.15+.6*Math.abs(Math.sin((calme?0:t/900)+p))));
x.globalCompositeOperation='lighter';
R=R.filter(r=>{r.y-=11*k;etoile(r.x,r.y,6,'#fff',1);x.globalAlpha=.6;x.fillStyle=r.c;x.fillRect(r.x-1.5,r.y,3,30);if(r.y>r.ty)return true;eclat(r.x,r.y,r.c);return false});
P=P.filter(p=>(p.l-=p.u*k)>0);
P.forEach(p=>{p.x+=p.dx*k;p.y+=p.dy*k;p.dy+=.04*k;p.dx*=.975;p.dy*=.975;
x.globalAlpha=p.l*.6;x.strokeStyle=p.c;x.lineWidth=1.5;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.dx*5,p.y-p.dy*5);x.stroke();
if(Math.random()<.7)etoile(p.x,p.y,3+p.l*3,p.c,p.l)});
if(s>3&&s<9.5)S.forEach(e=>{let q=calme?1:Math.max(0,Math.min(1,(s-3-e.r)/1.8));if(!q)return;q=1-Math.pow(1-q,3);
const sc=calme?1:.7+.3*Math.sin(t/160+e.p),grand=!calme&&Math.sin(t/300+e.p*7)>.96;
etoile(e.sx+(e.tx-e.sx)*q,e.sy+(e.ty-e.sy)*q,e.pas*(grand?2.4:.95)*sc,e.c,fin*(.6+.4*sc))});
requestAnimationFrame(dessine)}
requestAnimationFrame(dessine);
let attente;
document.getElementById('go').onclick=()=>{feu();clearTimeout(attente);attente=setTimeout(()=>document.querySelector('#famille section').scrollIntoView({behavior:calme?'auto':'smooth'}),9500)};
document.getElementById('feu').onclick=feu;
document.querySelectorAll('.carte button').forEach(b=>b.onclick=()=>{const r=b.getBoundingClientRect(),c=getComputedStyle(b).backgroundColor;eclat(r.x+r.width/2,r.y,c);b.textContent='Lumière reçue ✨'});
// Collez ici les deux valeurs de votre projet Supabase (jamais la clé secrète)
const URL_SB='https://vqbkfirouwqchtqidoud.supabase.co', CLE_SB='sb_publishable_2uWwZcnXhdlONBcdd1d_5A_EgswlSN7', COMPTE='famille@example.com';
const $=id=>document.getElementById(id);
if(!window.supabase){$('refus').textContent='Connexion impossible. Vérifiez Internet et actualisez la page.'}else{
const sb=supabase.createClient(URL_SB,CLE_SB,{auth:{persistSession:false}});
const PORTRAITS=['maman','papa','freres','grande-soeur','petite-soeur'];
async function mots(){const{data,error}=await sb.from('messages').select('nom,texte').order('cree_le',{ascending:false});
if(error)return $('info').textContent='Les messages ne se chargent pas. Réessayez.';
$('mots').replaceChildren(...data.map(m=>{const d=document.createElement('div'),b=document.createElement('strong');d.className='mot';b.textContent=m.nom;d.append(b,'\n'+m.texte);return d}))}
async function album(){const store=sb.storage.from('souvenirs');
const{data,error}=await store.list('',{limit:100,sortBy:{column:'name',order:'asc'}});
const noms=(data||[]).filter(f=>f.id).map(f=>f.name);
if(error)return $('info').textContent='Album : '+error.message;
if(!noms.length)return $('info').textContent='Album vide : aucun fichier trouvé à la racine de « souvenirs ».';
$('info').textContent='';
const{data:liens}=await store.createSignedUrls(noms,86400);
$('grille').replaceChildren();
(liens||[]).forEach((l,i)=>{if(!l.signedUrl)return;const n=noms[i],base=n.replace(/\.[^.]+$/,'').toLowerCase(),r=PORTRAITS.indexOf(base);
const video=/\.(mp4|webm|mov)$/i.test(n),el=document.createElement(video?'video':'img');el.src=l.signedUrl;
if(base==='moi'&&!video){$('moi').src=l.signedUrl;$('moi').hidden=false;return}
if(r>=0&&!video){el.className='portrait';el.alt='Portrait';const c=document.querySelectorAll('#famille .carte')[r];c.querySelector('.lanterne,.portrait').replaceWith(el);return}
if(video){el.controls=true;el.playsInline=true;el.preload='metadata'}else{el.alt='Souvenir de famille';el.loading='lazy';el.onclick=()=>{const g=document.querySelector('dialog');g.firstElementChild.src=el.src;g.showModal()}}
$('grille').append(el)})}
$('ouvrir').onclick=async()=>{$('ouvrir').disabled=true;$('refus').textContent='Un instant…';
const{error}=await sb.auth.signInWithPassword({email:COMPTE,password:$('code').value.trim()});
if(error){$('ouvrir').disabled=false;$('refus').textContent=error.message==='Invalid login credentials'?'Code incorrect. Réessayez.':'Refusé : '+error.message;return}
document.querySelector('main').hidden=false;$('env').classList.add('ouvert');$('env').inert=true;scrollTo(0,0);$('go').click();window.lanceMusique();album();mots()};
$('code').onkeydown=e=>{if(e.key==='Enter')$('ouvrir').click()};
$('envoyer').onclick=async()=>{const nom=$('nom').value.trim(),texte=$('texte').value.trim();
if(!nom||!texte)return $('info').textContent='Écrivez votre prénom et votre message.';
$('envoyer').disabled=true;const{error}=await sb.from('messages').insert({nom,texte});$('envoyer').disabled=false;
if(error)return $('info').textContent='Le message n’est pas parti. Réessayez.';
$('texte').value='';$('info').textContent='Merci, votre message est arrivé ✨';eclat(innerWidth/2,innerHeight/2,'#ff9ec0');mots()};
document.querySelector('dialog').onclick=e=>e.currentTarget.close();
}
(()=>{const N=[[60,1],[65,1.5],[64,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]];
let a,coupe=false,video=false;const b=document.getElementById('son');
function note(m,t,d){[[1,.14],[2,.035]].forEach(([h,v])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=440*Math.pow(2,(m-69)/12)*h;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.5);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.6)})}
function joue(){let t=a.currentTime+.1;N.forEach(([m,d])=>{note(m,t,d*.6);t+=d*.6});
const fin=t+1.5,attend=()=>a.currentTime<fin?setTimeout(attend,500):joue();attend()}
const regle=()=>{if(a)(coupe||video||document.hidden)?a.suspend():a.resume()};
document.getElementById('ouvrir').addEventListener('click',()=>{const A=window.AudioContext||window.webkitAudioContext;if(a||!A)return;a=new A();a.resume()});
let lancee=false;window.lanceMusique=()=>{if(!a||lancee)return;lancee=true;b.hidden=false;joue()};
b.onclick=()=>{coupe=!coupe;b.textContent=coupe?'🔇':'🔊';regle()};
document.addEventListener('play',()=>{video=true;regle()},true);
['pause','ended'].forEach(e=>document.addEventListener(e,()=>{video=false;regle()},true));
document.addEventListener('visibilitychange',regle)})();
