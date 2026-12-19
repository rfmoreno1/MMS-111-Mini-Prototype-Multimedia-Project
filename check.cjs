// Run with node check.cjs at the repository root. This exercises the logic, not browser layout.
const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const code=fs.readFileSync(__dirname+'/js/app.js','utf8');
const css=fs.readFileSync(__dirname+'/css/styles.css','utf8');
assert(html.indexOf('bootstrap-grid.min.css') < html.indexOf('css/styles.css'));
assert(html.includes('md:col-6') && html.includes('js/app.js'));
assert(css.includes('prefers-reduced-motion') && css.includes('focus-visible'));
assert(fs.readFileSync(__dirname+'/css/bootstrap-grid.min.css','utf8').includes('.md\\:col-6'));
const el={focus(){},setAttribute(){},removeAttribute(){},querySelector(){return this}};
const document={body:{classList:{toggle(){}}},querySelector:()=>el,querySelectorAll:s=>s==='nav button'?[]:[el,el,el]};
const window={scrollTo(){}},matchMedia=()=>({matches:false}),ResizeObserver=class{observe(){}};
function tests(){
 for(let [choice,time] of [['I’ll bring','45 minutes'],['I can’t','0 minutes']]){
 reset();hit('Skip intro');assert.equal(page,'quick');assert(card.innerHTML.includes('1 of 3'));hit('Read Mama');assert(card.innerHTML.includes('2 of 3'));assert.equal(card.innerHTML.split('<button').length,3);hit(choice);assert(card.innerHTML.includes('3 of 3'));assert(card.innerHTML.includes(time));hit('Why this matters');hit('Return to activity');assert(card.innerHTML.includes(time));assert.equal(log.length,0)}
 reset();
 function hit(s){
 let btn=card.innerHTML.split('<button').slice(1).find(a=>a.split('</button>')[0].includes(s)&&a.includes('onclick'));
 assert(btn,page+' missing '+s);eval(btn.split('onclick="')[1].split('"')[0])}
 hit('Skip intro');hit('Read Mama');hit('I’ll bring');hit('Explore the full app');assert.equal(page,'guide');hit('Try the buttons');
 for(let [name,min] of [['Accept request',45],['Split task',15],['Decline',0]]){hit(name);assert(el.textContent.startsWith(min+' min'));assert.equal(log.length,0)}
 hit('Next · Navigation');hit('Back');hit('Back');hit('Try the buttons');hit('Next · Navigation');hit('Start simulation');assert.equal(page,'dispatch');assert.equal(log.length,0);
 for(let i=0;i<27;i++){
 reset();hit('Skip intro');hit('Read Mama');hit('I’ll bring');hit('Explore the full app');hit('Skip tutorial');let expected=0;
 for(let j=0;j<3;j++){
 let k=Math.floor(i/3**j)%3;
 if(k===0){expected+=total();hit('Accept request')}
 if(k===1){expected+=jobs[j][7][0][1];hit('Split task');hit('Save proposal')}
 if(k===2)hit('Decline');
 let saved=JSON.stringify(log);
 if(j===0){hit('Hear Mia');hit('Try Mama');hit('Ask Ate');assert(card.innerHTML.includes('Ate still coordinates'));hit('Try the other');assert(card.innerHTML.includes('Mama follows up'));hit('Read course');hit('Return to activity');hit('Back to my receipt');assert.equal(page,'done');assert.equal(saved,JSON.stringify(log))}
 hit('Compare your options');hit('Split');hit('Practice saying no');hit('Set a limit');hit('Try another reply');hit('Ask for help');hit('Back to receipt');
 assert.equal(JSON.stringify(log),saved);hit(j===2?'View shift summary':'Next request')
 }
 assert(card.innerHTML.includes(expected+' min committed'));hit('Revisit the lunch');hit('Try Mama');hit('Ask the whole');hit('Return to My shift');assert.equal(page,'history');hit('Finish & read');hit('Explore the readings');hit('References & credits');hit('Replay from')
 }
 hit('Skip intro');hit('Read Mama');hit('I’ll bring');hit('Explore the full app');hit('Skip tutorial');go('rules');hit('Ask everyone');hit('View pending');assert(card.innerHTML.includes('Open to everyone'));hit('Volunteer');hit('Undo response');assert.equal(log.length,0);
 go('guide');hit('Return to where I was');assert.equal(page,'dispatch');assert(all);
 hit('Split task');split=[1,0,2];go('guide');hit('Practice the buttons');hit('Decline');hit('Back to button guide');hit('Course notes');hit('Quick guide');hit('Return to where I was');assert.equal(page,'split');assert.deepEqual(split,[1,0,2]);
 go('restart');hit('Keep my place');assert.equal(page,'split');hit('Save proposal');assert.equal(log[0].time,20);
 go('about');hit('Return to activity');assert.equal(page,'done');
 hit('Undo response');hit('Split task');assert.deepEqual(split,[1,0,2]);split=[0,0,0];hit('Save proposal');assert.equal(log[0].type,'Accepted');
 go('history');assert(card.innerHTML.includes('45 min requested'));
 go('restart');hit('Clear shift and restart');assert.equal(log.length,0);assert(!all);
 console.log('27 shifts passed, including reply practice, saved totals, replay, rule switch and undo.')
}
eval(code+';\n('+tests.toString()+')()');
function luminance(hex){
 const [r,g,b]=hex.match(/../g).map(c=>parseInt(c,16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
 return r*.2126+g*.7152+b*.0722;
}
const palette=['fff3ea','ffe000','71cedc','e2f56c','ff9394','ffffff'];
for(const [ink,fills,min] of [['13110f',palette,4.5],['302922',['fff3ea','e2f56c'],4.5],['3e3630',['fff3ea','e2f56c'],4.5],['163864',['fff3ea'],4.5],['ffffff',['181511','942f30'],4.5],['30146d',[...palette,'ffbd05'],3],['215f59',['fffefa'],3]]){
 for(const bg of fills){
 const [a,b]=[luminance(ink),luminance(bg)].sort((a,b)=>b-a);
 const ratio=(a+.05)/(b+.05);assert(ratio>=min);console.log(ink,bg,ratio.toFixed(2));
 }}
