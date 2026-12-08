const $=id=>document.getElementById(id);let lvl=1,cur=null,rec=null;
$('lv').innerHTML=['Beginner','Intermediate','Expert'].map((n,i)=>`<button data-l="${i+1}">${n}</button>`).join('');
$('sf').innerHTML=SELF.map(s=>`<label><input type="checkbox" id="c_${s[0]}" checked> ${s[1]}</label>`).join('');
function list(){document.querySelectorAll('#lv button').forEach(b=>b.classList.toggle('on',b.dataset.l==lvl));
$('ls').innerHTML=S.map((s,i)=>s[0]==lvl?`<button data-i="${i}" style="margin:3px">${s[1]=='i'?'📥 Inbound':'📤 Outbound'} · ${TN[s[2]]}</button>`:'').join('')}
$('lv').onclick=e=>{if(e.target.dataset.l){lvl=+e.target.dataset.l;list();$('pr').hidden=$('rs').hidden=$('lp').hidden=true;stopLive()}};
$('ls').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;stopLive();cur=S[i];$('pr').hidden=false;$('lp').hidden=true;$('rs').hidden=true;
$('ti').textContent=(cur[1]=='i'?'Inbound call: the customer calls you. Start with your greeting.':'Outbound call: you call the customer. Start with your opening.')+' · '+TN[cur[2]];
$('cu').textContent=cur[3].replace(/[“”]/g,'"');$('tx').value='';
$('sc').textContent=cur[1]=='i'?'Hello, xyz service center. How may I help you? → “Before we proceed, please be informed that this call is recorded for quality & training purposes.” → repeat the issue → solve it → “Do you need any other help?” → “Thanks for your call, have a nice day!”':'“Hello, I am ABC from xyz service center.” → “May I speak to Mr./Ms. ...? Is this the right time to talk?” → privacy statement → “I called you to ...” → solve it → “Thanks for giving your valuable time, have a nice day!”';
$('pr').scrollIntoView({behavior:'smooth'})};
$('pl').onclick=()=>{const u=new SpeechSynthesisUtterance(cur[3].replace(/^Task:.*?(says|shouts|answers): /,'').replace(/[“”]/g,''));u.lang='en-IN';speechSynthesis.cancel();speechSynthesis.speak(u)};
$('mc').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)return alert('Speech input works in Chrome or Edge. Please type instead.');
if(rec){rec.stop();return}rec=new SR();rec.lang=$('lg').value;rec.continuous=true;
rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)$('tx').value+=($('tx').value?' ':'')+e.results[i][0].transcript};
rec.onend=()=>{rec=null;$('mc').textContent='🎤 Speak'};rec.start();$('mc').textContent='⏹ Stop'};
function evaluate(){
const s=cur,T=$('tx').value.toLowerCase().trim(),out=s[1]=='o',W=[];
if(T.length<25)return alert('Please write or speak your call first.');
const R=r=>r.test(T),chk=id=>$('c_'+id).checked,
has=k=>K[k][1].split(',').some(w=>/^[a-z ]{1,3}$/.test(w)?new RegExp('\\b'+w.trim()+'\\b').test(T):T.includes(w));
const priv=/record|रिकॉर्ड/,close=/nice day|great day|thanks for your call|thank you for calling|valuable time|dhanyawad|धन्यवाद/;
const PR=out?[
['Introduce yourself and center',3,/(i am|my name|this is|main)[\s\S]*service cent/],
['Ask for the customer and a right time',2,/may i speak|speak (to|with)|right time|convenient time|good time|talk now|baat/],
['Privacy statement (call recorded)',5,priv],
['Tell the purpose of the call',2,/called you|calling (you )?(to|about|regarding|for)|reason (for|of)|purpose|regarding|to inform|to ask|to remind|to update|to confirm/],
['Closing script',3,close]]:[
['Standard greeting',2,/(hello|namaste|namaskar|good (morning|afternoon|evening))[\s\S]*service cent/],
['“How may I help you?”',2,/how may i help|how can i help|may i help|madad|मदद/],
['Privacy statement (call recorded)',3,priv],
['Paraphrase the customer\'s query',3,/so you|you (said|mentioned|are saying|want|need|have)|let me (confirm|repeat)|to confirm|aap (keh|bata|chahte)|samajh/],
['Ask “any other help?” before closing',2,/other (help|question|query|issue)|anything else|aur koi|और कोई/],
['Closing script',2,close]];
let pe=0,pm=0;PR.forEach(p=>{pm+=p[1];if(R(p[2]))pe+=p[1];else W.push(['Process',p[0]+' missing',p[1]])});
const proc=pe+15-pm;
const en=/hello|namaste|good (morning|afternoon|evening)/.test(T.slice(0,70))&&/nice day|thank|dhanyawad/.test(T.slice(-90));
let et=en?2:0;if(!en)W.push(['Etiquette','Opening and closing should be in English',2]);
[['sp','Speech speed / pitch'],['hd','Hold process'],['in','Interruption'],['tr','Call transfer']].forEach(c=>{if(chk(c[0]))et+=2;else W.push(['Etiquette',c[1],2])});
const PL=[['please / kindly',/please|kindly|kripya|कृपया/],['thanks',/thank|dhanyawad|धन्यवाद/],['an apology for inconvenience',/sorry|apolog|maaf|माफ|khed/,s[2]!='P'],['“May I know…” polite asking',/may i know|may i have|could you|kya main/],['respect words (you / aap / sir / madam)',/\byou\b|aap|sir|madam|\bji\b/],['verbal nods (all right / okay / sure)',/all right|alright|okay|sure|of course|\bji\b|haan|theek/],['pleasantries (pleasure / welcome / for sure)',/pleasure|welcome|for sure|certainly|happy to/]];
let pol=10;PL.forEach(p=>{if(p[2]!==false&&!R(p[1])){pol--;W.push(['Polite language','Missing '+p[0],1])}});
const pz=(T.match(/\b(hmm+|umm+|uh+|ah+)\b/g)||[]).length,cm=(T.match(/\bmust\b|\bonly\b|what is your (model|name)/g)||[]).length;
if(pz+cm){pol-=pz+cm;W.push(['Polite language','Pause words or command language ('+(pz+cm)+'×)',pz+cm])}
et+=Math.max(0,pol);
const items=s[4].split(' ');let ps=35;const ih=items.map(k=>has(k));
ih.forEach((h,i)=>{if(!h){const m=i?3:15;ps-=m;W.push(['Problem solving',(i?'Missed: ':'Core step missed: ')+K[items[i]][0],m])}});
if(R(/(can't|cannot|not able to) (send|share)/)){ps-=10;W.push(['Problem solving','Denied sending information',10])}
ps=Math.max(0,ps);let at=30;
if(R(/can'?t change|cannot change|company'?s provision|(do not|don'?t) (have any )?idea|not my (job|department)/)){at-=5;W.push(['Attitude','Negative language',5])}
if(!chk('ini')){at-=5;W.push(['Attitude','Negative behaviour / no initiative',5])}
if(!chk('act')){at-=5;W.push(['Attitude','Active rate: unsure questions not noted and revisited',5])}
if(R(/you complain|no use (even )?if you|talk to (my )?boss/)){at-=30;W.push(['Taboo language','Language that hurts the customer\'s ego',30])}
const cr=(T.match(/you made a mistake|your mistake|forget it|we already called|you did not receive|aapki galti/g)||[]).length;
if(cr){at-=5*cr;W.push(['Taboo language','Criticising the customer ('+cr+'×)',5*cr])}
const rh=(T.match(/i (have )?(already|just) (said|told|explained)|did i not say/g)||[]).length;
if(rh){at-=5*rh;W.push(['Taboo language','Rhetorical language ('+rh+'×)',5*rh])}
if('IE'.includes(s[2])&&!has('ap')){at-=5;W.push(['Attitude','No empathy shown to an upset customer',5])}
at=Math.max(0,at);
const cats=[['Telephonic process',proc,15],['Communication etiquette',et,20],['Problem solving & professionalism',ps,35],['Service attitude',at,30]];
const tot=cats.reduce((a,c)=>a+c[1],0),pass=[70,75,80][s[0]-1];
$('rs').hidden=false;
$('rs').innerHTML=`<h2>Score: ${tot}/100 <span class="${tot>=pass?'ok':'bad'}">${tot>=pass?'Passed':'Needs more practice'}</span></h2><div class="m" id="who"></div><div class="m">Pass mark at this level: ${pass}</div>`
+cats.map(c=>`<div>${c[0]}: <b>${c[1]}/${c[2]}</b><div class="bar"><i style="width:${c[1]/c[2]*100}%"></i></div></div>`).join('')
+'<h3>Where marks were lost</h3>'+(W.length?'<ul>'+W.map(w=>`<li>${w[0]}: ${w[1]} <b class="bad">−${w[2]}</b></li>`).join('')+'</ul>':'<p class="ok">No deductions. Excellent call!</p>')
+'<h3>What this customer needed</h3><ul>'+items.map((k,i)=>`<li class="${ih[i]?'ok':'bad'}">${ih[i]?'✓':'✗'} ${K[k][0]}</li>`).join('')+'</ul>';
$('who').textContent=[$('nm').value,$('cn').value].filter(Boolean).join(' · ');
$('rs').scrollIntoView({behavior:'smooth'})}
$('go').onclick=evaluate;
list();
