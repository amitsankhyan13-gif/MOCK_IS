let live=null;
const Q={hr:'Till what time are you open?',inv:'What should I bring with me?',bk:'What about my data? Should I do something?',st:'So what is the status right now?',dt:'By when will this be done?',sms:'Can you send me these details by message?',cv:'Please tell me a better time to talk.',esc:'I want to talk to someone senior.',ref:'How will I track this? Give me a reference number.',cbk:'When exactly will someone call me back?',ts:'Is there anything I can try myself first?',pb:'What do you want to know from me?',vis:'Do I have to come to the center?',av:'Is it actually available?',chg:'And how much will it cost me?',rdy:'So is it ready?',pol:'What does your policy say?',pur:'Why are you calling me?',ok:'How will you handle my phone?',arr:'Has it arrived?',sr:'Will you note my request?',bkp:'How exactly do I do that?',wr:'What do you need from me to check?',nm:'Should I tell you the engineer name?',ps:'Why is the part delayed?',alt:'What can we do about the day?',sm:'Did you note all my problems?',ack:'Will somebody actually see my suggestion?',ex:'Why is it not covered?',ver:'Hello? Who is this? Is it about me?',rem:'Do I have to collect it?'};
const hk=(k,T)=>K[k][1].split(',').some(w=>/^[a-z ]{1,3}$/.test(w)?new RegExp('\\b'+w.trim()+'\\b').test(T):T.includes(w));
const CL=/nice day|great day|thanks for your call|thank you for calling|valuable time|dhanyawad|धन्यवाद/;
const BAD=/you complain|no use (even )?if you|talk to (my )?boss|you made a mistake|your mistake|forget it|aapki galti/;
const stt=t=>$('stt').textContent=t;
const sst=t=>{if(live&&!live.nomic)stt(t)};
function bub(w,t){const d=document.createElement('div');d.className='b '+(w=='c'?'bc':'ba');d.textContent=(w=='c'?'👤 ':'🧑‍💼 ')+t;$('chat').appendChild(d);$('chat').scrollTop=1e5;live.log.push([w,t])}
function say(t,cb){bub('c',t);let done=0,started=0,w1,w2;
const f=()=>{if(!done){done=1;clearTimeout(w1);clearTimeout(w2);cb&&cb()}};
if(!window.speechSynthesis){setTimeout(f,900);return}
const u=new SpeechSynthesisUtterance(t);u.lang='en-IN';u.onstart=()=>{started=1;clearTimeout(w1)};u.onend=f;u.onerror=f;
speechSynthesis.cancel();speechSynthesis.speak(u);w1=setTimeout(()=>{if(!started)f()},2000);w2=setTimeout(f,30000)}
function stopLive(){if(live&&!live.over){live.over=1;clearTimeout(live.sil);try{live.r&&live.r.abort()}catch(e){}window.speechSynthesis&&speechSynthesis.cancel()}}
function listen(){if(!live||live.over||live.nomic||live.r)return;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR){stt('This browser cannot listen. Use Chrome, or type your reply below.');return}
const r=new SR();live.r=r;r.lang=$('lg').value;r.continuous=true;r.interimResults=true;let txt='';
const stop=()=>{try{r.stop()}catch(e){}};
r.onspeechstart=()=>{live.t=Date.now()};r.onspeechend=()=>{if(live.t){live.sec+=(Date.now()-live.t)/1000;live.t=0}};
r.onresult=e=>{txt='';for(let i=0;i<e.results.length;i++)txt+=' '+e.results[i][0].transcript;txt=txt.trim();
$('hear').textContent='🎤 '+txt;clearTimeout(live.sil);live.sil=setTimeout(stop,2200)};
r.onerror=e=>{if(e.error=='not-allowed'||e.error=='service-not-allowed'){live.nomic=1;stt('Microphone is blocked. Click the 🔒 icon next to the address bar, allow Microphone, reload the page. Meanwhile you can type below.')}
else if(e.error=='network')stt('The speech service could not be reached. It needs internet and works in Chrome (not Brave). You can type below.');
else if(e.error=='audio-capture')stt('No microphone found, or another app is using it.')};
r.onend=()=>{clearTimeout(live.sil);live.r=null;if(live.over||live.busy||live.nomic)return;
if(txt){$('hear').textContent='';turn(txt)}
else{live.idle=(live.idle||0)+1;if(live.idle>=4){live.idle=0;stt('Nothing heard. Tap 🎤 to listen again, or type below.')}else setTimeout(listen,300)}};
try{r.start();stt('🎤 Listening… speak, then pause for 2 seconds')}catch(e){live.r=null}}
function turn(t){live.busy=true;live.idle=0;clearTimeout(live.sil);bub('a',t);live.agent.push(t);live.words+=t.split(/\s+/).length;
live.cum+=' '+t.toLowerCase();live.turns++;
const s=live.s,items=s[4].split(' '),c=live.cum,low=t.toLowerCase();let r,end=0;
if(live.stage==0){live.stage=1;r=s[3].replace(/^Task:.*?(says|shouts|answers): /,'').replace(/[“”]/g,'')}
else if(CL.test(low)){r='Thank you, goodbye.';end=1}
else if(BAD.test(low))r='Excuse me? Please do not talk to me like that.';
else if('IE'.includes(s[2])&&!hk('ap',c)&&live.angry++<2)r='You are not even apologising! I am really upset.';
else{const k=items.find(k=>k!='ap'&&!hk(k,c));r=k?(Q[k]||'Okay, and then?'):'Okay, I understand. Is that all?'}
if(live.turns>=10&&!end){r='I have to go now, bye.';end=1}
sst('Customer is replying…');say(r,()=>{live.busy=false;end?finish():listen()})}
function finish(){if(!live||live.over)return;live.over=1;clearTimeout(live.sil);try{live.r&&live.r.abort()}catch(e){}
window.speechSynthesis&&speechSynthesis.cancel();$('hear').textContent='';stt('Call ended');const rs=$('rs');
if(live.agent.join(' ').length<25){rs.hidden=false;rs.innerHTML='<h3>Call ended</h3><p>No reply was captured, so there is nothing to score. Check the microphone message at the top of the call, then start again, or type your replies in the box.</p>';return}
$('tx').value=live.agent.join('. ');
const wpm=live.sec>4?Math.round(live.words/(live.sec/60)):0,okw=wpm>=80&&wpm<=170;
if(wpm)$('c_sp').checked=okw;evaluate();if(rs.hidden)return;
rs.insertAdjacentHTML('beforeend','<h3>Voice check</h3><p class="m">'+(wpm?`Your measured speaking speed was about ${wpm} words per minute (comfortable range 80–170), so the speech-speed item was ${okw?'passed':'marked down'}.`:'Speaking speed could not be measured (typed or very short reply), so your self-check was used.')+'</p><h3>Call transcript</h3>');
live.log.forEach(l=>{const p=document.createElement('p');p.className='m';const b=document.createElement('b');b.textContent=l[0]=='c'?'Customer: ':'You: ';p.append(b,l[1]);rs.appendChild(p)});
const d=document.createElement('button');d.textContent='⬇ Download result';
d.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rs.innerText],{type:'text/plain'}));a.download='call-result.txt';a.click()};rs.appendChild(d)}
$('lc').onclick=()=>{stopLive();live={s:cur,agent:[],log:[],cum:'',stage:0,turns:0,sec:0,words:0,angry:0};
$('lp').hidden=false;$('pr').hidden=true;$('rs').hidden=true;$('chat').innerHTML='';$('hear').textContent='';
const m=cur[3].match(/^Task: (.*?) (Customer|A different)/);$('lt').textContent=(m?'Your task: '+m[1]+'. ':'')+'Level '+cur[0]+' · '+TN[cur[2]];
$('lp').scrollIntoView({behavior:'smooth'});const L=live;
const go=()=>{if(live!==L||L.over)return;if(cur[1]=='o'){sst('Customer picks up…');say('Hello?',listen)}else{sst('Phone ringing… answer with your greeting');bub('c','📞 Ring ring… (incoming call)');listen()}};
if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){stt('Asking for microphone access… tap Allow');
navigator.mediaDevices.getUserMedia({audio:true}).then(s=>{s.getTracks().forEach(t=>t.stop());go()}).catch(e=>{L.nomic=1;stt('Microphone not available ('+(e.name||'error')+'). Click the 🔒 icon next to the address bar, allow Microphone, reload. You can type your replies below.');go()})}else go()};
$('mic').onclick=()=>{if(!live||live.over)return;if(live.r){clearTimeout(live.sil);try{live.r.stop()}catch(e){}}else if(!live.busy){live.nomic=0;listen()}};
$('sd').onclick=()=>{const v=$('ty').value.trim();if(!v||!live||live.over||(live.busy&&!live.r))return;
live.busy=true;clearTimeout(live.sil);try{live.r&&live.r.abort()}catch(e){}$('ty').value='';$('hear').textContent='';turn(v)};
$('ty').onkeydown=e=>{if(e.key=='Enter')$('sd').click()};
$('ec').onclick=finish;
