const enc = new TextEncoder(), dec = new TextDecoder();
const ITER = 310000;
function b64(buf){const a=new Uint8Array(buf);let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));return btoa(s)}
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const norm = p => p.trim().toLowerCase();
async function keyFrom(pass,salt){
  const base=await crypto.subtle.importKey('raw',enc.encode(norm(pass)),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function lock(obj,pass){
  const salt=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12));
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFrom(pass,salt),enc.encode(JSON.stringify(obj)));
  return {v:1,salt:b64(salt),iv:b64(iv),data:b64(data)};
}
async function unlock(file,pass){
  const out=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(file.iv)},await keyFrom(pass,unb64(file.salt)),unb64(file.data));
  return JSON.parse(dec.decode(out));
}
// Returns {embed, open} for a Spotify share link, or null
function spotify(url){
  try{
    const u=new URL(url.trim());
    if(u.protocol!=='https:'||u.hostname!=='open.spotify.com')return null;
    const m=u.pathname.match(/\/(track|playlist|album|episode)\/([A-Za-z0-9]+)/);
    return {open:u.href, embed:m?`https://open.spotify.com/embed/${m[1]}/${m[2]}`:null};
  }catch{return null}
}
const search = q => 'https://open.spotify.com/search/' + encodeURIComponent(q + ' Taylor Swift');

function defaults(){
  const M=(message)=>({message}), C=(coupon,message='')=>({coupon,message}), S=(song,message)=>({link:search(song),message}), P=(message)=>({message,photos:[]});
  const list=[
    M("Welcome to your Advent calendar! 25 little doors, all made for you. 💗"),
    S("Lover","This one makes me think of us."),
    C("One big, long, extra tight hug","Redeemable any time."),
    P("Exhibit A: we are very cute."),
    M("Why did the Christmas tree go to the barber? It needed a trim. (Please laugh, I'm your partner.) 🎄"),
    C("Movie night: you pick, I don't complain"),
    S("Paper Rings","Dance with me in the kitchen?"),
    P("One of my favourite memories."),
    M("Official report: you have been dangerously cute all week. Please continue."),
    C("Breakfast in bed"),
    S("Enchanted","How I felt about meeting you."),
    P("Look at us. Who allowed this?"),
    M("Lucky number 13! Today you get main character privileges. ✨"),
    C("A date night planned entirely by me"),
    M("I love you more than I love the last slice of pizza. This is serious."),
    S("You Are In Love","For the quiet moments."),
    C("Win any argument, one time only"),
    P("I would relive this day."),
    M("Reasons I like you: your laugh, your face, your laugh again."),
    C("A 15 minute massage"),
    S("Mine","Because you are."),
    P("Us, being iconic."),
    M("Two sleeps until Christmas Eve. Are you excited or VERY excited?"),
    C("Your favourite dessert, delivered by me"),
    M("Merry Christmas, my love. You are my favourite gift. 🎁💗")
  ];
  return {year:2026,name:"my love",from:"Me",music:"",days:list};
}
function el(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(Boolean));return e}
const CAT='<svg viewBox="0 0 120 90" aria-hidden="true"><path class="tail" d="M28 62C6 60 4 36 18 24" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><g fill="currentColor"><rect class="leg" x="34" y="66" width="9" height="22" rx="4"/><rect class="leg b" x="50" y="66" width="9" height="22" rx="4"/><rect class="leg" x="66" y="66" width="9" height="22" rx="4"/><rect class="leg b" x="80" y="66" width="9" height="22" rx="4"/><ellipse cx="57" cy="62" rx="36" ry="19"/><circle cx="88" cy="40" r="23"/><path d="M68 32L70 6L88 20ZM90 20L108 6L109 33Z"/></g><g fill="#4a2148"><ellipse class="eye" cx="81" cy="39" rx="3" ry="4"/><ellipse class="eye" cx="98" cy="39" rx="3" ry="4"/></g><path d="M86 47h7l-3.500 4z" fill="#e0508f"/></svg>';
const DOG='<svg viewBox="0 0 120 90" aria-hidden="true"><path class="tail" d="M28 60Q10 50 14 32" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><g fill="currentColor"><rect class="leg" x="33" y="66" width="11" height="22" rx="5"/><rect class="leg b" x="49" y="66" width="11" height="22" rx="5"/><rect class="leg" x="66" y="66" width="11" height="22" rx="5"/><rect class="leg b" x="80" y="66" width="11" height="22" rx="5"/><ellipse cx="57" cy="62" rx="36" ry="19"/><circle cx="86" cy="38" r="23"/><rect x="94" y="38" width="25" height="19" rx="9"/></g><g fill="#8a5a44"><ellipse cx="68" cy="37" rx="9" ry="21" transform="rotate(18 68 37)"/><ellipse class="eye" cx="94" cy="32" rx="3" ry="4"/><circle cx="116" cy="43" r="5"/></g><path d="M103 56q5 13 10 0z" fill="#ff7fa8"/></svg>';
function critters(){
  const add=(cls,html)=>{const d=el('div',{className:cls,ariaHidden:'true'});d.innerHTML=html;document.body.append(d);return d};
  for(const c of ['cat walk one','cat walk two','cat sit','cat dog walk three','cat dog sit left']){
    const dog=c.includes('dog'), d=add(c,dog?DOG:CAT);
    d.onclick=()=>{const h=el('span',{className:'meow',textContent:dog?'woof 💗':'meow 💗'});d.append(h);setTimeout(()=>h.remove(),1200)};
  }
  add('garden',Array.from({length:14},(_,i)=>`<span style="animation-delay:-${i%5*.6}s">${['🌷','🌸','🌼','🌺'][i%4]}</span>`).join(''));
}
function sparkle(){for(let i=0;i<18;i++){const s=el('span',{className:'fall',textContent:['🌸','💗','🌷','🎀','✨','🌼'][i%6],ariaHidden:'true'});s.style.cssText=`left:${Math.random()*96}vw;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;document.body.append(s)}}
