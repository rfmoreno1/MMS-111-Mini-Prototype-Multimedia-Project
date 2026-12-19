
const jobs=[
['Bring Nico his lunch','Mama','Ate, naiwan ni Nico ang baon niya. Can you bring it to school?','Home','Nico’s school','Before noon','1.8 km',[['Prepare and pack lunch',15],['Travel to school',20],['Find Nico and hand it over',10]]],
['Pick up the medicine','Papa','Ate, please check Lola’s prescription and pick up her medicine on your way home.','Pharmacy','Lola’s house','By 3 PM','2.4 km',[['Confirm the prescription',10],['Queue and collect',20],['Bring it to Lola',25]]],
['Get supplies for Nico','Nico','Ate, may project ako bukas. Can you get my materials on your way back?','School supplies','Home','By 6 PM','1.2 km',[['Check the materials list',10],['Shop for supplies',15],['Bring them home',15]]]];
let i=0,all=false,log=[],page='intro',split=[],sound=false;
const card=document.querySelector('article'),cv=document.querySelector('canvas'),people=['Mia (you)','Nico','Mama','Papa','Volunteer'];
function map(){
let w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cv.width=w*2;cv.height=h*2;let c=cv.getContext('2d');c.scale(2,2);
function path(points,color,width){c.beginPath();points.forEach(([x,y],k)=>k?c.lineTo(x*w,y*h):c.moveTo(x*w,y*h));c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke()}
c.fillStyle='#ffeeda';c.fillRect(0,0,w,h);
c.save();c.translate(w/2,h/2);c.rotate(-.22);for(let x=-850;x<850;x+=96)for(let y=-750;y<750;y+=71){c.fillStyle=(x*3+y)%7===0?'#bad9b7':'#fff3ea';c.beginPath();c.roundRect(x,y,89,64,5);c.fill();for(let j=0;j<3;j++){c.fillStyle=(x*3+y)%7===0?'#9bc99c':'#f7ded1';c.fillRect(x+9+j*26,y+10,18,23+j*6)}}c.restore()
path([[-.1,.45],[.1,.59],[.15,.83],[.46,1.1]],'#a3d9df',32)
let pts=[[[.21,.56],[.4,.56],[.4,.37],[.64,.37],[.64,.23],[.79,.23]],[[.23,.24],[.23,.43],[.56,.43],[.56,.58],[.79,.58]],[[.76,.24],[.6,.24],[.6,.42],[.38,.42],[.38,.56],[.21,.56]]][i];
for(let p of [[[0,.13],[.5,.58],[1,.83]],[[.1,1],[.5,.58],[.94,0]],[[.32,0],[.4,.37],[.4,1]],[[0,.56],[1,.56]],[[0,.23],[1,.23]],pts]){path(p,'#dadad1',16);path(p,'#fffefa',13)}
path(pts,'white',11);path(pts,'#215f59',6);
function marker([a,b],s,color){let x=a*w,y=Math.max(52,b*h);c.fillStyle=color;c.beginPath();c.arc(x,y,10,0,7);c.fill();c.fillStyle='white';c.beginPath();c.arc(x,y,4,0,7);c.fill();c.font='bold 13px system-ui';let l=c.measureText(s).width+22;let left=Math.max(6,Math.min(w-l-6,x-l/2));c.fillStyle=color;c.beginPath();c.roundRect(left,y-46,l,30,9);c.fill();c.fillStyle='white';c.fillText(s,left+11,y-26)}
marker(pts[0],jobs[i][3],'#181511');marker(pts.at(-1),jobs[i][4],'#942f30');
}
new ResizeObserver(map).observe(cv);
let guideFrom='',notesFrom='guide',restartFrom='guide',draftIndex=-1;
let tourStep=1;
function tour(n){
 tourStep=n;render();window.scrollTo(0,0);card.querySelector('h1').focus({preventScroll:true})
}
function previewChoice(k){
 document.querySelectorAll('.trial button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===k)));
 document.querySelector('#outcome').textContent=[
 '45 min for Mia. You take all three steps yourself.',
 '15 min for Mia in this example. You pack lunch. Someone still needs to volunteer for the other 30 minutes. In the shift, you choose who to ask.',
 '0 min for Mia. You decline without a penalty. Your family still needs to arrange lunch.'
 ][k]
}
function go(p){
 if(p==='guide'&&page!=='about'&&page!=='guide')tourStep=1;
 if(p==='guide'&&page!=='about'&&page!=='guide')guideFrom=['intro','quickYes','quickNo'].includes(page)?'':page;
 if(p==='about'&&page!=='readings')notesFrom=page;
 if(p==='restart')restartFrom=page;
 page=p;render();window.scrollTo(0,0);(card.querySelector('h1')||card).focus({preventScroll:true})}
function reset(){i=0;log=[];split=[];guideFrom='';draftIndex=-1;all=false;go('intro')}
function next(){i=Math.min(log.length,jobs.length-1);go('dispatch')}
function total(){return jobs[i][7].reduce((a,t)=>a+t[1],0)}
function mine(){return jobs[i][7].reduce((a,t,j)=>a+(split[j]===0?t[1]:0),0)}
function finish(type){draftIndex=-1;if(type==='Split proposed'&&mine()===total())type='Accepted';log.push({i,type,rule:all?'Ask everyone':'Ate first',time:type==='Accepted'?total():type==='Split proposed'?mine():0,plan:type==='Split proposed'?[...split]:null});go('done')}
function plan(){return '<b>'+mine()+' min for you</b> · '+(total()-mine())+' min to share'}
function edit(){if(draftIndex!==i)split=[0,4,4];draftIndex=i;go('split')}
const notes=[["01   /   DESIGN NOTES","Who’s on call?","For Filipino siblings and parents who plan errands in a family group chat.",["A favor or a duty?","Why is a daughter praised for managing alone, then expected to make sure her brother never has to?"],["A familiar screen","The route and ₱0 receipt borrow the look of a delivery app. They give an ordinary favor a visible cost in time."],["Try changing the rule","“Ask everyone” opens the job to volunteers. Mama’s message still begins with “Ate.” Who does the family expect to answer?"]],["02   /   COURSE CONNECTIONS","What the app counts","Two readings shaped the choices on your screen.",["Unit 3  ·  The digital housewife","Jarrett (2016) shows how enjoyable online participation can create unpaid value for platforms. Hati borrows that tension. Mia can love helping Nico and still feel obliged to say yes."],["Unit 4  ·  Data feminism","D’Ignazio and Klein (2020) ask whose work becomes visible in data. The 45 minutes include packing and finding Nico. The app gives no generosity score. Minutes cannot measure guilt."],["A question for the family","If Mia stays home but arranges every step, whose work does the receipt miss?"]],["03   /   REFERENCES","Readings & credits","MMS 111    /    Gender and Multimedia",["Unit 4","D’Ignazio, C., & Klein, L. F. (2020). Data feminism. The MIT Press.","10.7551/mitpress/11805.001.0001"],["Unit 3","Jarrett, K. (2016). Feminism, labour and digital media: The digital housewife. Routledge.","10.4324/9781315720111"],["Production & privacy","AI assisted with writing code.\nThe family, messages, routes and times are fictional.\nNo real requests, payments or location tracking occur."]]];
let timer;
let preview=0,reply=0,large=false,noMotion=false;
function selectRule(v){all=v;render();document.querySelectorAll('.ruleopt')[Number(v)].focus({preventScroll:true})}
function togglePref(key,checked){if(key==='large')large=checked;else noMotion=checked;document.body.classList.toggle(key,checked)}
function showCompare(){preview=log.at(-1).type==='Accepted'?0:log.at(-1).type==='Declined'?2:1;go('compare')}
function choosePreview(j){preview=j;render();document.querySelectorAll('.chart')[j].focus({preventScroll:true})}
const familyScenes=[["MIA’S MEMORY   /   FICTION","Same missing lunch","“When I was Nico’s age, I left my lunch on the kitchen table, too.”",["THEN   /   MAMA TO MIA","“Kaya mo na ’yan, anak. Use your allowance for lunch today.”"],["TODAY   /   MAMA TO MIA","“Ate, naiwan ni Nico ang baon niya. Can you bring it to school?”"],["MIA","“I wanted him to eat. I just wished someone had come for me, too.”"]],["FAMILY CHAT   /   TRY BOTH","Now you’re Mama","Rewind to the moment before Mama sent the request. Which message would you put in the family chat?",["Ask Ate to arrange it","“Ate, kung busy ka, can you find someone to bring Nico’s lunch?”"],["Ask the whole family","“Sino ang may oras? I’ll check the replies and make sure Nico gets lunch.”"]],["ONE POSSIBLE OUTCOME","Ate still coordinates","Mia can stay in class, but her phone keeps lighting up.",["MIA   /   10:17 AM","“Pa, can you bring the lunch? I’ll send you the gate number.”"],["PAPA   /   10:22 AM","“Okay. Can you also tell Nico where to meet me?”"],["WHO FOLLOWED UP?","Papa makes the trip. Mia still finds a driver, sends directions and contacts Nico. None of that appears on her travel receipt."]],["ONE POSSIBLE OUTCOME","Mama follows up","Mia can decide whether she has time to answer.",["PAPA   /   10:17 AM","“I’m passing the school. I can take the lunch.”"],["NICO   /   10:22 AM","“I’ll meet Papa at the gate. I’ll set a reminder to pack my lunch tomorrow.”"],["WHO FOLLOWED UP?","Mama checks the replies. Nico takes a step toward preventing a repeat. Who could take the next turn so Mama gets a break, too?"]]];
let familyFrom='done';
function memory(){familyFrom=page;go('memory')}
function quickProgress(title,step){
 const bars=[1,2,3].map(n=>'<span class="'+(n<=step?'filled':'')+'"></span>').join('');
 return '<span class="tag">'+title+'　/　'+step+' of 3<i aria-hidden="true">'+bars+'</i></span>'
}
// All routes share the same DOM shell. Focus follows the heading after navigation.
function render(){
document.body.classList.toggle('quickFlow',page.startsWith('quick'));
const scene=["memory","mama","delegated","shared"].indexOf(page);document.body.classList.toggle("familyScene",scene>0);
document.body.classList.toggle("routePage",page==="dispatch"&&log.length<3);
clearTimeout(timer);
let ni=['about','readings','credits'].indexOf(page);
document.body.classList.toggle('focus',ni>=0||scene>=0||page.startsWith('quick')||['intro','guide','restart'].includes(page));
document.body.classList.toggle('start',page==='intro');
let [title,who,msg,a,b,due,km,tasks]=jobs[i],finished=log.length===3,last=log.at(-1);
document.querySelector('#stops').innerHTML=`<div><b>${a}</b><small>Pickup</small></div><div><b>${b}</b><small>Drop-off</small></div>`;
document.querySelector('#mode').textContent=all?'Ask everyone · Open requests':'Ate first · Auto-assigned';
document.querySelectorAll('nav button').forEach(e=>{e.removeAttribute('aria-current');if(e.id===(['done','compare','practice','reply','split'].includes(page)?'dispatch':page))e.setAttribute('aria-current','page')});
let nextBtn=finished?'<button class="primary" onclick="go(\'history\')">View shift summary</button>':'<button class="primary" onclick="next()">Next request →</button>';
const back='<button class="link" onclick="go(\'dispatch\')">← Dispatch</button>';
let rows=tasks.map(([s,m])=>`<div class="lineItem step"><b>${s}</b><small>${m} min</small></div>`).join('');
let html='';
if(page==='intro'){
html=`<div class="art" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="390" height="172" viewBox="0 0 390 172"><g stroke="#13110f" stroke-width="2.4" stroke-linejoin="round"><path fill="#71cedc" d="M-18 0H84V44Q84 107 20 107H-18Z"/><path fill="#ff9394" d="M294 -15H408V67H294Z"/><circle cx="84" cy="62" r="34" fill="#ffe000"/><path fill="#fff3ea" d="M286 23L336 108H236Z"/><path d="M84 30V94M52 62H116M61 39L107 85M61 85L107 39M252 81H320M268 54H304" fill="none"/><path fill="#e2f56c" d="M168 7L195 34L222 7L195 -20Z"/><path d="M143 91Q144 108 161 109Q144 110 143 127Q142 110 125 109Q142 108 143 91Z" fill="#13110f"/><path d="M354 113V139M341 126H367" stroke-width="4"/></g><path d="M15 128h64M15 141h64M15 154h64M317 12h57M317 25h57M317 38h57" fill="none" stroke="#13110f" stroke-width="3" stroke-dasharray="3 10"/></svg></div><div class="introCenter"><div class="splash"><div class="portrait" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g stroke="#13110f" stroke-width="1.8" fill="#fff3ea" stroke-linejoin="round" stroke-linecap="round"><circle cx="40" cy="40" r="38"/><path fill="#13110f" d="M21 39Q20 21 40 20T59 39Q57 48 62 52Q70 62 56 62Q54 70 40 66Q29 71 23 62Q8 60 18 50Z"/><path d="M22 72Q25 59 40 59T58 72Q40 83 22 72Z"/><path d="M31 61Q40 73 49 61M35 56V61Q40 66 45 61V56M25 42Q18 39 21 46L26 48M55 42Q62 39 59 46L54 48"/><path d="M24 35L25 46Q26 58 40 59Q55 58 55 44V34Z"/><path fill="#13110f" d="M23 42L24 31H55V42L47 36L48 40L39 36L40 40L32 36Z"/><path d="M22 32Q22 16 40 16Q58 16 58 32Z"/><path d="M20 35Q17 26 25 26Q39 22 55 26Q62 26 60 35Q40 31 20 35Z"/><path stroke-width="1.3" d="M24 29V33M28 28V32M32 27V32M36 27V31M40 27V31M44 27V31M48 27V32M52 28V32M56 29V33M29 43L34 42M46 42L51 43M37 53Q40 55 43 53M32 69V74M48 69V74M36 16L33 12M39 16L39 9M42 16L45 11M44 16L50 14"/><path stroke-width="3" d="M32 46V48M48 46V48"/><path stroke="#fff3ea" stroke-width="1" d="M19 53Q16 59 23 59M23 51Q21 56 25 57M58 52Q62 56 56 58M28 60L26 58"/></g></svg><i class="logo"></i></div><strong>Hati</strong><p>ATE ON CALL</p><span class="motto">A family favor, already assigned.</span></div><button id="skip" onclick="go('quick')">Skip intro →</button></div><div class="art" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="390" height="172" viewBox="0 0 390 172"><g transform="rotate(180 195 86)"><g stroke="#13110f" stroke-width="2.4" stroke-linejoin="round"><path fill="#e2f56c" d="M-18 0H84V44Q84 107 20 107H-18Z"/><path fill="#71cedc" d="M294 -15H408V67H294Z"/><circle cx="84" cy="62" r="34" fill="#ff9394"/><path fill="#fff3ea" d="M286 23L336 108H236Z"/><path d="M84 30V94M52 62H116M61 39L107 85M61 85L107 39M252 81H320M268 54H304" fill="none"/><path fill="#e2f56c" d="M168 7L195 34L222 7L195 -20Z"/><path d="M143 91Q144 108 161 109Q144 110 143 127Q142 110 125 109Q142 108 143 91Z" fill="#13110f"/><path d="M354 113V139M341 126H367" stroke-width="4"/></g><path d="M15 128h64M15 141h64M15 154h64M317 12h57M317 25h57M317 38h57" fill="none" stroke="#13110f" stroke-width="3" stroke-dasharray="3 10"/></g></svg></div>`;
timer=setTimeout(()=>go('quick'),(noMotion||matchMedia('(prefers-reduced-motion: reduce)').matches)?0:2550)}
if(page==='restart')html=`<span class="tag">New shift</span><h1>Start over?</h1><p>This clears the current requests, decisions and draft. Your reading preferences will stay in place.</p><button class="primary" onclick="go(restartFrom)">Keep my place</button><button class="secondary" onclick="reset()">Clear shift and restart</button>`;
if(page==='quick')html=`${quickProgress('How to play',1)}<h1>You’re Mia, the eldest.</h1>
<p>You’re about to study when a message from Mama pops up. Your brother forgot his lunch.</p>
<div class="note" style="background:#71cedc"><b>One request. One decision.</b><p>Read Mama’s message and pick one of two replies. You’ll see who takes on the work and how much time it costs.</p></div>
<p>There’s no score. Your reply stays in this fictional family chat.</p>
<button class="primary" onclick="go('quickAsk')">Read Mama’s message →</button><details class="settings"><summary>Reading preferences</summary><label><input type="checkbox" onchange="togglePref('large',this.checked)" ${large?'checked':''}>Larger text</label><label><input type="checkbox" onchange="togglePref('noMotion',this.checked)" ${noMotion?'checked':''}>Skip animation on replay</label></details>`;
if(page==='quickAsk')html=`${quickProgress('Family chat',2)}<h1>Bring Nico his lunch</h1>
<div class="note" style="background:#e2f56c"><b>Mama · Before noon</b><p>“<span lang="fil">Ate, naiwan ni Nico ang baon niya.</span> Can you bring it to school?”</p></div>
<p>Hati already assigned this to you. It takes 45 minutes to pack, travel and find Nico.</p>
<p class="question"><b>How do you reply?</b></p>
<button class="primary" onclick="go('quickYes')">I’ll bring it.</button>
<button class="secondary" onclick="go('quickNo')">I can’t. Please ask everyone.</button>`;
if(page==='quickYes'||page==='quickNo'){
 const yes=page==='quickYes';
 html=`${quickProgress('Finished',3)}<h1>${yes?'You take the trip.':'Mama asks the family.'}</h1>
 <div class="note" style="background:${yes?'#ffe000':'#71cedc'}"><b>${yes?'45 minutes of your time':'0 minutes of delivery time'}</b>
 <p>${yes?'You pack for 15 minutes, travel for 20 and spend 10 finding Nico. Studying waits.':'You keep studying. Mama checks who can go and follows up. The delivery is still open.'}</p></div>
 <p>${yes?'You wanted to help Nico. But why did the app pick you before it checked who was free?':'Saying no moved the planning to Mama. Who else could take a turn organizing care?'}</p>
 <p><b>Helping can be a choice. Being the eldest daughter shouldn’t make it automatic.</b></p>
 <button class="primary" onclick="go('about')">Why this matters · Course notes</button>
 <button class="secondary optional" onclick="go('guide')">Optional · Explore the full app</button>`
}
if(page==='guide'){
 const navHelp=`<p><b>Guide</b> explains the buttons. Return to where I was brings you back.</p>
 <p><b>Home</b> opens the first unanswered request.</p>
 <p><b>Rules</b> lets you choose between asking Ate first and asking everyone.</p>
 <p><b>My shift</b> shows your responses and minutes. After three requests, open the summary for the course readings.</p>`;
 const prefs=`<details class="settings"><summary>Reading preferences</summary><label><input type="checkbox" onchange="togglePref('large',this.checked)" ${large?'checked':''}>Larger text</label><label><input type="checkbox" onchange="togglePref('noMotion',this.checked)" ${noMotion?'checked':''}>Skip animation on replay</label></details>`;
 if(guideFrom && tourStep===1)html=`<span class="tag">Quick guide</span><h1>What does this button do?</h1>
 <button class="primary" onclick="go(guideFrom)">Return to where I was</button>
 <details><summary>Getting around</summary>${navHelp}</details>
 <details><summary>Answering a request</summary>
 <p><b>What’s included?</b> shows the minutes behind each step.</p>
 <p><b>Accept request</b> or <b>Volunteer</b> commits your time for the whole errand.</p>
 <p><b>Split task</b> lets you pick a person for each step. <b>Save proposal</b> counts only your time. Nobody else has agreed yet.</p>
 <p><b>Decline</b> or <b>Pass</b> keeps your time free without a penalty.</p></details>
 <details><summary>After a decision</summary>
 <p><b>Undo response</b> removes your latest answer and reopens that errand.</p>
 <p><b>Compare your options</b> previews other outcomes. <b>Practice saying no</b> lets you try a private reply.</p>
 <p><b>Hear Mia’s side</b> opens a memory after lunch. <b>Try Mama’s role</b> changes who asks for help.</p>
 <p><b>Next request</b> continues the shift. <b>View shift summary</b> shows your totals after the third response.</p></details>
 <button class="secondary" onclick="tour(2)">Practice the buttons</button>
 <button class="secondary" onclick="go('about')">Course notes & credits</button>${prefs}`;
 else {
 html=guideFrom?'<span class="tag">Practice only</span>':'<span class="tag">Tutorial · '+tourStep+' of 3</span>';
 if(tourStep===1)html+=`<h1>You’re Mia, the eldest.</h1><p>Mama wants you to bring your brother his lunch. The app has already assigned it to you because you’re Ate. You still get to decide.</p>
 <div class="note"><b>Read the family chat</b><p>Find out who needs help and what they’re asking you to do.</p></div>
 <div class="note"><b>Check the time</b><p>Open “What’s included?” to see how long each step takes.</p></div>
 <p>Try a sample first. Practice won’t count toward your three requests.</p>
 <button class="primary" onclick="tour(2)">Try the buttons →</button>
 <button class="secondary" onclick="next()">Skip tutorial and start</button>`;
 if(tourStep===2)html+=`<h1>Try a response</h1><p>Deliver Nico’s lunch. Packing takes 15 minutes, travel takes 20 and finding Nico takes 10.</p>
 <div class="trial">${['Accept request','Split task','Decline'].map((name,k)=>'<button class="secondary" aria-pressed="false" onclick="previewChoice('+k+')">'+name+'</button>').join('')}</div>
 <div class="note" id="outcome" role="status" aria-atomic="true">Choose a button to preview Mia’s time. Try as many as you like. Nothing here is saved.</div>
 ${guideFrom?'<button class="primary" onclick="tour(1)">Back to button guide</button>':'<button class="primary" onclick="tour(3)">Next · Navigation →</button><button class="secondary" onclick="tour(1)">Back</button>'}`;
 if(tourStep===3)html+=`<h1>Find your way</h1><p>Look for these four buttons in the navigation bar.</p><div class="note">${navHelp}</div><p>Your first decision starts on the next screen. No messages will be sent.</p>
 <button class="primary" onclick="next()">Start simulation →</button><button class="secondary" onclick="tour(2)">Back</button>`;
 html+=prefs;
 }
}
if(page==='dispatch')html=finished?`<h1>Shift complete</h1><p>You responded to all three requests.</p>${nextBtn}<button class="secondary" onclick="reset()">Try another shift</button>`:`<div class="lineItem"><span class="tag">${all?'Open to everyone':'Assigned to you'}</span><small>${i+1} of 3</small></div><h1>${title}</h1><div class="sub">${due} · ${all?'Any available family member can volunteer.':'The family picked you because you’re Ate.'}</div><div class="quote"><b>${who} · Family chat</b>“${i===0?'<span lang="fil">Ate, naiwan ni Nico ang baon niya.</span> Can you bring it to school?':msg}”</div><div class="stats"><div><b>${total()} min</b><small>Estimated</small></div><div><b>${km}</b><small>Distance</small></div><div><b>₱0</b><small>Task pay</small></div></div><details><summary>What’s included in ${total()} min?</summary>${rows}</details><button class="primary" onclick="finish('Accepted')">${all?'Volunteer':'Accept request'} →</button><div class="buttons"><button onclick="edit()">Split task</button><button onclick="finish('Declined')">${all?'Pass':'Decline'}</button></div>`;
if(page==='split')html=`${back}<h1>Split the work</h1><p>${title}</p><p class="sub">Choose who could take each step. If you keep all three, the app records an acceptance.</p>${tasks.map(([s,m],j)=>`<div class="lineItem step"><label for="p${j}"><b>${s}</b><small>${m} min</small></label><select id="p${j}" onchange="split[${j}]=+this.value;document.querySelector('#my').innerHTML=plan()">${people.map((n,k)=>`<option value="${k}" ${split[j]===k?'selected':''}>${n}</option>`).join('')}</select></div>`).join('')}<div class="quote" id="my" aria-live="polite" aria-atomic="true">${plan()}</div><button class="primary" onclick="finish('Split proposed')">Save proposal</button><p class="sub">Simulation only. No messages will be sent.</p>`;
if(page==='done')html=`<span class="tag">Request ${log.length} of 3</span><h1>${last.type}</h1><p>${title}</p><div class="quote"><strong class="big">${last.time} min</strong><br>of your time committed · ₱0 pay</div>${last.plan?tasks.map(([s,m],j)=>`<div class="lineItem step"><span>${s}</span><b>${people[last.plan[j]]} · ${m} min</b></div>`).join(''):last.type==='Declined'?'<p>You kept the time free. No explanation or penalty.</p>':rows}<p class="sub">${last.rule==='Ate first'?'The app assigned you this errand before anyone checked your availability.':'This request was open to the whole family.'}</p>${last.i===0?'<button class="primary" onclick="memory()">Hear Mia’s side →</button>':''}<button class="secondary" onclick="showCompare()">Compare your options →</button>${nextBtn}<button class="link" onclick="go('rules')">Review dispatch rule</button><button class="link" onclick="let undone=log.pop();i=undone.i;if(undone.plan){draftIndex=i;split=undone.plan.slice()}go('dispatch')">Undo response</button>`;
if(page==='rules')html=`<span class="tag">Dispatch settings</span><h1>Who gets asked first?</h1><p>Choose who gets asked about the next errand. Your earlier responses stay in My shift.</p>${['Ate first','Ask everyone'].map((s,j)=>`<button class="ruleopt" aria-pressed="${all===!!j}" onclick="selectRule(${!!j})">${all===!!j?'✓ ':''}${s}<small>${j?'The request stays open. Anyone can volunteer, including Nico.':'Every request goes to Mia because she’s the eldest daughter, even if someone else has time.'}</small></button>`).join('')}<p class="sub">The sender’s words stay the same. Changing an app setting can’t change a family habit on its own.</p>${finished?'<button class="primary" onclick="log=[];draftIndex=-1;next()">Clear shift and use this rule</button>':'<button class="primary" onclick="next()">View pending request →</button>'}`;
let offered=log.reduce((a,r)=>a+jobs[r.i][7].reduce((b,t)=>b+t[1],0),0),committed=log.reduce((a,r)=>a+r.time,0);
if(page==='history')html=`<span class="tag">My shift · Mia</span><h1>${committed} min committed</h1><p>${log.length} of 3 answered · ₱0 task pay</p>${log.length?`<div class="note"><b>${offered} min requested</b><span class="meter" aria-hidden="true"><i style="width:${100*committed/offered}%"></i></span><small>${committed} min for Mia · ${offered-committed} min outside her commitment</small></div>`:''}${log.map(r=>`<div class="lineItem step"><div><b>${jobs[r.i][0]}</b><small>${r.rule} · ${r.type}</small></div><b>${r.time} min</b></div>`).join('')||'<p>No responses yet.</p>'}<div class="quote">What would change if Mama asked “Sino ang may oras?” before naming Ate?</div>${log.length?'<button class="secondary" onclick="memory()">Revisit the lunch request</button>':''}<p class="sub">Estimates include planning and waiting. They can’t measure guilt, affection or the effort of saying no.</p>${finished?'<button class="primary" onclick="go(\'about\')">Finish & read course notes →</button><button class="secondary" onclick="go(\'rules\')">Try a different rule</button>':'<button class="primary" onclick="next()">Back to requests</button>'}`;
if(page==='compare'){
let vals=[total(),last.plan?last.time:tasks[0][1],0],saved=total()-vals[preview];
html=`<span class="tag">Time comparison</span><h1>Who takes the time?</h1><p>${title} · ${total()} minutes</p><p>Choose a scenario to compare. Your shift record stays the same.</p>
${['Accept','Split','Decline'].map((s,j)=>`<button class="chart" aria-pressed="${j===preview}" onclick="choosePreview(${j})"><span class="lineItem"><span>${j===preview?'✓ ':''}${s}</span><span>${vals[j]} min for you</span></span><span class="meter" aria-hidden="true"><i style="width:${100*vals[j]/total()}%"></i></span><small>${['You take every step.',last.plan?'Your proposed split.':'You take the first step and ask for help with the rest.','Your family needs another plan.'][j]}</small></button>`).join('')}
<div class="note" role="status">${saved? saved+' minutes would need someone else.':'You take the full errand.'} ${vals[preview]===last.time?'This matches your recorded time.':Math.abs(vals[preview]-last.time)+' minutes '+(vals[preview]>last.time?'more':'less')+' than your recorded time.'}</div>
<button class="primary" onclick="go('practice')">Practice saying no →</button><button class="secondary" onclick="go('done')">Back to receipt</button>`}
if(page==='practice'||page==='reply'){
let options=[who+', I can’t take this one today.',who+', may klase ako. Can someone else help?'];
html=page==='practice'?`<span class="tag">Private practice</span><h1>What would you say?</h1><p>Imagine you have class. Try a reply to ${who}. Nothing is sent or saved to your shift.</p>
${options.map((s,j)=>`<button class="reply ${j?'secondary':'primary'}" onclick="reply=${j};go('reply')">${j?'Ask for help':'Set a limit'} →<br>“${s}”</button>`).join('')}<button class="link" onclick="go('compare')">Back to comparison</button>`:`<span class="tag">Reply preview · Unsent</span><h1>Your time matters</h1><div class="quote">“${options[reply]}”</div><div class="note">${reply?'Who finds a volunteer? If Mia has to find a replacement, she still has to organize the errand.':'Is a reason required? What would it feel like if “I can’t” were enough?'}</div><button class="primary" onclick="go('practice')">Try another reply</button><button class="secondary" onclick="go('done')">Back to receipt</button>`}
if(scene>=0){
const [k,s,d,...parts]=familyScenes[scene];
html=`<span class="tag">${k}</span><h1>${s}</h1><p>${d}</p>
${parts.map(([speaker,body],j)=>scene===1?`<button class="reply ${j?'secondary':'primary'}" onclick="go('${j?'shared':'delegated'}')"><b>${speaker} →</b><span>${body}</span></button>`:`<div class="note"><b>${speaker}</b><p>${body}</p></div>`).join('')}
${scene===0?'<button class="primary" onclick="go(\'mama\')">Try Mama’s role →</button>':scene===1?'<p class="sub">Try both messages. Nothing is sent or added to the shift.</p>':`<button class="secondary" onclick="go('${scene===2?'shared':'delegated'}')">Try the other message</button>`}
<button class="primary" onclick="go(familyFrom)">${familyFrom==='history'?'Return to My shift':'Back to my receipt'}</button>
<button class="link" onclick="go('about')">Read course notes</button>`}
if(ni>=0){
let [tag,title,desc,...items]=notes[ni];
html=`<span class="tag">${tag}</span><h1>${title}</h1><p>${desc}</p>${items.map(([s,d,doi])=>`<div class="note"><b>${s}</b><p>${d.replace(/\n/g,'<br>').replace('Data feminism.','<i>Data feminism.</i>').replace('Feminism, labour and digital media: The digital housewife.','<i>Feminism, labour and digital media: The digital housewife.</i>')}</p>${doi?'<a target="_blank" rel="noopener" href="https://doi.org/'+doi+'">https://doi.org/'+doi+'</a>':''}</div>`).join('')}
<button class="primary" onclick="${["go('readings')","go('credits')","reset()"][ni]}">${['Explore the readings →','References & credits →','Replay from the start'][ni]}</button>
<button class="secondary" onclick="go('${[notesFrom,'about','readings'][ni]}')">← ${[notesFrom==='history'?'My shift':notesFrom==='guide'?'Quick guide':'Return to activity','Design notes','Course connections'][ni]}</button>`}
card.innerHTML=html;let heading=card.querySelector('h1');if(heading)heading.tabIndex=-1;document.title=(heading?heading.textContent+' · ':'')+'Hati — Ate on Call';cv.setAttribute('aria-label','Route from '+a+' to '+b+', '+km);map()
}render()
