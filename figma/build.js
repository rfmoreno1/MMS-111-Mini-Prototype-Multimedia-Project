// Source for the Figma MCP use_figma runtime. Requires a blank Design page and native Interactivity API.
const page=figma.currentPage;
if(page.children.length)throw Error("Use an empty page");
page.name='Hati  /  Ate on Call';
for(const style of ['Regular','Bold','Semi Bold'])await figma.loadFontAsync({family:'Inter',style});
const ink='192D2C',pine='075B49',mint='DDF4E9',orange='FF6538',rust='A33715',paper='F6F5F0',white='FFFFFF',gray='536562',light='E7ECE9';
const fill=h=>[{type:'SOLID',color:{r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4),16)/255}}];
function box(p,name,x,y,w,h,c,r=0){let b=figma.createFrame();p.appendChild(b);b.name=name;b.resize(w,h);b.x=x;b.y=y;b.fills=fill(c);b.cornerRadius=r;return b}
function txt(p,s,x,y,w,z=15,c=ink,b=0,a='LEFT'){let n=figma.createText();p.appendChild(n);n.name=s.slice(0,36);n.fontName={family:'Inter',style:['Regular','Semi Bold','Bold'][b]};n.fontSize=z;n.characters=s;n.textAutoResize='HEIGHT';n.resize(w,1);n.x=x;n.y=y;n.textAlignHorizontal=a;n.fills=fill(c);return n}
let frames=[],links=[];
function button(p,s,x,y,w,to,c=pine,fg=white,h=52){let b=box(p,s,x,y,w,h,c,15);txt(b,s,0,(h-20)/2,w,16,fg,2,'CENTER');links.push([b,to]);return b}
const header=figma.createComponent();header.name='Hati / On call';header.resize(390,76);header.x=0;header.y=-150;header.fills=fill(white);
box(header,'App icon',21,19,38,38,orange,12);
let bolt=figma.createNodeFromSvg('<svg width="23" height="27" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M12 1H22L14 11H21L5 26L9 15H2Z"/></svg>');header.appendChild(bolt);bolt.x=28;bolt.y=24;
txt(header,'Hati',68,19,104,29,ink,2);txt(header,'Mia  /  Ate',186,17,139,15,ink,2,'RIGHT');txt(header,'On call',186,39,139,13,pine,1,'RIGHT');box(header,'Avatar',336,18,39,39,mint,20);txt(header,'M',336,27,39,17,pine,2,'CENTER');
function screen(title){let i=frames.length,p=box(page,title,(i%4)*465,Math.floor(i/4)*940,390,844,paper);frames.push(p);let h=header.createInstance();p.appendChild(h);h.x=0;h.y=0;return p}
function map(p){let m=box(p,'Sampaguita Village',0,76,390,244,'E6E9DF');
let v=figma.createNodeFromSvg('<svg width="390" height="244" xmlns="http://www.w3.org/2000/svg"><path fill="#bedcc4" d="M0 0H119L92 74H0ZM212 190H330V244H192Z"/><path fill="none" stroke="#a6d7e0" stroke-width="23" d="M355 -20Q315 85 388 170L365 270"/><g fill="none" stroke="white" stroke-width="8"><path d="M-10 86H163L204 -10M-5 171H402M44 -10L10 260M103 0L74 245M240 -10V245M165 60V255M300 0V239M-5 126H242M114 37H412M239 80H410M0 211H390"/></g><path fill="none" stroke="#075b49" stroke-width="7" stroke-linejoin="round" d="M82 171H165V126H240V80H300"/><g stroke="white" stroke-width="4"><circle cx="82" cy="171" r="10" fill="#075b49"/><circle cx="300" cy="80" r="10" fill="#ff6538"/></g></svg>');m.appendChild(v);v.x=0;v.y=0;v.name='Route • 1.8 km';
for(let [x,y,w,s,c] of [[46,125,74,'Home',pine],[236,34,127,'Nico’s school',ink]]){let l=box(m,s,x,y,w,32,c,10);txt(l,s,0,7,w,14,white,2,'CENTER')}
txt(m,'SAMPAGUITA',12,30,124,11,gray,2)}
for(let open of [false,true]){
let p=screen(open?'02  /  Open request':'01  /  Assigned to Ate');map(p);
let q=box(p,'Lunch dispatch',0,290,390,554,white,26);box(q,'Handle',172,12,46,4,light,2);
let tag=box(q,'Assignment',22,34,158,30,open?mint:'FFE6D9',15);txt(tag,open?'Open to everyone':'Assigned to you',0,6,158,14,open?pine:rust,2,'CENTER');
button(q,'Rules  →',267,26,101,2+Number(open),paper,pine,44);
txt(q,'Bring Nico his lunch',22,82,350,29,ink,2);
txt(q,open?'Anyone in the family can volunteer.':'The family picked you because you’re Ate.',22,126,350,15,gray);
let a=box(q,'Family chat',22,168,346,106,paper,17);txt(a,'MAMA    /    10:15 AM',16,14,310,12,rust,2);txt(a,'Ate, naiwan ni Nico ang baon niya. Can you bring it to school?',16,40,310,16);
for(let [j,s,k] of [[0,'1.8 km','Distance'],[1,'45 min','Total time'],[2,'₱0','Task pay']]){txt(q,s,22+118*j,301,103,22,ink,2);txt(q,k,22+118*j,331,104,14,gray)}
button(q,'See time breakdown  →',22,361,346,4+Number(open),mint,pine,44);
button(q,open?'Volunteer for this errand':'Accept request',22,421,346,8);
button(q,'Split the work',22,484,180,6+Number(open),paper,pine,48);button(q,open?'Pass':'Decline',212,484,156,10,'FFF0E9',rust,48)}
function heading(p,k,s,d){txt(p,k,24,112,340,13,rust,2);txt(p,s,24,153,350,29,ink,2);txt(p,d,24,207,342,17,gray)}
for(let i=0;i<2;i++){let p=screen('0'+(3+i)+'  /  Rules • '+(i?'Open':'Ate'));heading(p,'DISPATCH SETTINGS','Who gets asked first?','Choose a rule to see how it changes the same request from Mama.');
for(let j=0;j<2;j++){let a=box(p,j?'Everyone':'Ate',22,294+j*151,346,134,j===i?pine:white,19);links.push([a,j]);let c=i===j?white:ink;txt(a,j?'Ask everyone':'Ate first',18,19,210,21,c,2);txt(a,j===i?'Current':'Apply →',230,22,96,14,c,2,'RIGHT');txt(a,j?'Anyone can offer to help. Mia can decide whether she has time.':'Every request goes straight to Mia because she’s the eldest daughter.',18,62,308,16,c)}
txt(p,'Notice who Mama still addresses when the request is open to everyone.',24,622,342,17,gray);button(p,'Return to dispatch',22,754,346,i)}
const steps=['Prepare and pack lunch','Travel to school','Find Nico and hand it over'];
for(let share of [false,true])for(let i=0;i<2;i++){let p=screen('0'+(frames.length+1)+'  /  '+(share?'Split':'Time')+(i?' • Open':' • Ate'));heading(p,'LUNCH DELIVERY    /    BEFORE NOON',share?'Split the work':'Where do 45 min go?',share?'Offer to pack lunch and ask someone else to take it to school. They can decline.':'A short trip includes time spent getting ready and finding Nico at school.');
for(let j=0;j<3;j++){let b=box(p,steps[j],22,292+98*j,346,87,white,16);txt(b,steps[j],15,15,310,17,ink,2);txt(b,[15,20,10][j]+' min   /   '+(share&&j?'Ask for a volunteer':'Mia (you)'),15,46,319,15,pine,1)}
txt(p,share?'15 min for you · 30 min to share':'45 minutes · ₱0 task pay',22,616,350,19,pine,2);button(p,share?'Propose this split':'Split the work',22,692,346,share?9:6+i);button(p,'Back to request',22,755,346,i,white,pine)}
for(let j=0;j<3;j++){let s=['Accepted','Split proposed','Declined'][j],p=screen((frames.length+1)+'  /  '+s);heading(p,'MY SHIFT    /    LUNCH DELIVERY',s,['You’ll pack the lunch, travel to school and find Nico before noon.','You offered to pack lunch. A volunteer still needs to cover the trip.','You kept this time free. Your family can ask someone else.'][j]);let b=box(p,'Time receipt',22,291,346,188,pine,21);txt(b,'YOUR TIME COMMITTED',21,22,305,13,mint,2);txt(b,[45,15,0][j]+' min',20,51,308,49,white,2);txt(b,'₱0 task pay    /    1.8 km route',21,136,310,16,white,1);
txt(p,'“Ate, ikaw na lang.”',23,524,345,26,ink,2);txt(p,'What did you have to put aside? A timer can count the trip. It can’t measure the guilt of saying no.',23,573,340,17,gray);
button(p,'Try again with “Ask everyone”',22,692,346,1);button(p,'Restart with “Ate first”',22,755,346,0,white,pine)}
const notes=[["01   /   DESIGN NOTES","Who’s on call?","For Filipino siblings and parents who plan errands in a family group chat.",["A favor or a duty?","Mia wants her brother to have lunch. Why does being his older sister mean she has to be free to deliver it?"],["A familiar screen","The route and ₱0 receipt borrow the look of a delivery app. They give an ordinary favor a visible cost in time."],["Try changing the rule","“Ask everyone” opens the job to volunteers. Mama’s message still begins with “Ate.” Who does the family expect to answer?"]],["02   /   COURSE CONNECTIONS","What the app counts","Two readings shaped the choices on your screen.",["Unit 3  ·  The digital housewife","Jarrett (2016) shows how enjoyable online participation can create unpaid value for platforms. Hati borrows that tension. Mia can love helping Nico and still feel obliged to say yes."],["Unit 4  ·  Data feminism","D’Ignazio and Klein (2020) ask whose work becomes visible in data. The 45 minutes include packing and finding Nico. The app gives no generosity score. Minutes cannot measure guilt."],["A question for the family","What would you ask Mia before assuming she has time?"]],["03   /   REFERENCES","Readings & credits","MMS 111    /    Gender and Multimedia",["Unit 4","D’Ignazio, C., & Klein, L. F. (2020). Data feminism. The MIT Press.","10.7551/mitpress/11805.001.0001"],["Unit 3","Jarrett, K. (2016). Feminism, labour and digital media: The digital housewife. Routledge.","10.4324/9781315720111"],["Production & privacy","AI assisted with writing code.\nThe family, messages, routes and times are fictional.\nNo real requests, payments or location tracking occur."]]];
function addScreen(name,x,y,color=paper){let p=box(page,name,x,y,390,844,color);frames.push(p);return p}
for(let i=0;i<2;i++){
let p=addScreen(i?'Launch / Wordmark':'Launch / Bolt',465*i,-1100,pine);
let size=i?94:52;let b=box(p,'Mark',195-size/2,i?280:396,size,size,orange,size*.32);
let v=header.children.find(n=>n.x===28).clone();b.appendChild(v);v.rescale(size/38);v.x=size*.19;v.y=size*.14;
let a=txt(p,'Hati',0,i?391:450,390,57,white,2,'CENTER');a.opacity=i?1:0;
let d=txt(p,'ATE ON CALL',0,475,390,15,mint,2,'CENTER');d.letterSpacing={unit:'PIXELS',value:3};d.opacity=i?1:0;
button(p,'Skip intro  →',111,745,168,13,pine,white)
}
let guide=addScreen('Start / How to play',930,-1100);guide.appendChild(header.createInstance());
txt(guide,'QUICK GUIDE    /    1 MIN',22,111,346,13,rust,2);
txt(guide,'You’re Mia, the eldest.',22,149,350,29,ink,2);
txt(guide,'Mama needs a favor. Your family has already assigned it to you. What will you do?',22,205,346,17,gray);
for(let [i,[s,d]] of [['Check the route','Tap “See time breakdown” to find the work behind a short trip.'],['Choose your response','Accept all 45 minutes, split the work or decline without a penalty.'],['Try another rule','Tap Rules → Ask everyone. See who Mama addresses this time.']].entries()){
let b=box(guide,s,22,306+115*i,346,103,white,17);box(b,'Step',14,16,32,32,mint,16);txt(b,String(i+1),14,22,32,16,pine,2,'CENTER');txt(b,s,58,15,275,17,ink,2);txt(b,d,58,44,275,15,gray)}
txt(guide,'After your receipt, open the course notes to explore the readings behind Hati.',22,669,346,15,gray);
button(guide,'Start dispatch  →',22,754,346,0);
for(let p of frames.slice(8,11)){
for(let n of p.children)if(n.y>=692)n.y+=9;
button(p,'Finish & read course notes  →',22,639,346,14,ink,white)
}
for(let [i,[k,s,d,...items]] of notes.entries()){
let p=addScreen(s,465*i,2820);p.appendChild(header.createInstance());
txt(p,k,22,106,346,13,rust,2);txt(p,s,22,139,350,29,ink,2);txt(p,d,22,188,346,16,gray);
let y=255;
for(let [j,[title,body,doi]] of items.entries()){
let b=box(p,title,22,y,346,180,j===2?mint:white,17);
txt(b,title,16,13,316,16,pine,2);let t=txt(b,body,16,41,315,15,ink);let h=41+t.height+16;
if(doi){let a=body.indexOf('). ')+3;let z=body.lastIndexOf('. ');await figma.loadFontAsync({family:'Inter',style:'Italic'});t.setRangeFontName(a,z,{family:'Inter',style:'Italic'});h=41+t.height+16;txt(b,'https://doi.org/'+doi,16,h-6,318,12,pine,1);h+=19}
b.resize(346,h);y+=h+11}
button(p,['Explore the readings  →','References & credits  →','Replay from the start'][i],22,728,346,i===2?11:15+i);
button(p,i?'← Back':'← Quick guide',22,785,346,13+i,paper,pine,44)
}
for(let [i,p] of frames.slice(14).entries()){let y=245;for(let [j,b] of p.children.slice(4,7).entries()){let h=[[139,150,158],[170,170,108],[143,143,161]][i][j];b.y=y;b.resize(346,h);if(b.children.length===3)b.children[2].y=h-28;y+=h+10}}
for(let p of frames.slice(8,11))for(let n of p.children)if(n.y===524||n.y===573)n.y-=16;
for(let i=11;i<=12;i++){let p=frames[i];let before=await p.getInteractionsAsync();if(!before.length)await p.createInteractionAsync({trigger:{type:'AFTER_DELAY',delay:i===11?0.2:0.85},actions:[{type:'NAVIGATE_TO',destinationId:frames[i+1].id,transition:{type:i===11?'SMART_ANIMATE':'DISSOLVE',duration:i===11?0.46:0.22,easing:{type:'EASE_OUT'}}}]})}
let checked=0;
for(let [b,i] of links){
const dest=frames[i].id;
const existing=await b.getInteractionsAsync();
if(!existing.length)await b.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[{type:'NAVIGATE_TO',destinationId:dest,transition:{type:'INSTANT'}}]});
let found=await b.getInteractionsAsync();
if(found.some(v=>v.trigger.type==='ON_CLICK'&&v.actions[0].type==='NAVIGATE_TO'&&v.actions[0].destinationId===dest&&v.actions[0].transition.type==='INSTANT'))checked++;
}
const cream='FFF3EA',black='13110F',sun='FFE000',sky='71CEDC',lime='E2F56C',red='FF9394';
for(let style of ['Regular','Medium','SemiBold','Bold','Italic'])await figma.loadFontAsync({family:'Jost',style});
function label(p,s,x,y,w,z=16,style='Medium',align='LEFT'){let t=txt(p,s,x,y,w,z,black,0,align);t.fontName={family:'Jost',style};return t}
function edge(n,c=cream,r=8,dy=4){n.fills=fill(c);n.cornerRadius=r;n.strokes=fill(black);n.strokeWeight=2;n.strokeAlign='INSIDE';if(dy)n.effects=[{type:'DROP_SHADOW',visible:true,color:{...fill(black)[0].color,a:1},offset:{x:2,y:dy},radius:0,spread:0,blendMode:'NORMAL'}];return n}
function art(p,s,x,y,k,name){let v=figma.createNodeFromSvg(s);p.appendChild(v);if(k!==1)v.rescale(k);v.x=x;v.y=y;v.name=name;return v}
const portrait="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><g stroke=\"#13110f\" stroke-width=\"1.8\" fill=\"#fff3ea\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"40\" cy=\"40\" r=\"38\"/><path fill=\"#13110f\" d=\"M21 39Q20 21 40 20T59 39Q57 48 62 52Q70 62 56 62Q54 70 40 66Q29 71 23 62Q8 60 18 50Z\"/><path d=\"M22 72Q25 59 40 59T58 72Q40 83 22 72Z\"/><path d=\"M31 61Q40 73 49 61M35 56V61Q40 66 45 61V56M25 42Q18 39 21 46L26 48M55 42Q62 39 59 46L54 48\"/><path d=\"M24 35L25 46Q26 58 40 59Q55 58 55 44V34Z\"/><path fill=\"#13110f\" d=\"M23 42L24 31H55V42L47 36L48 40L39 36L40 40L32 36Z\"/><path d=\"M22 32Q22 16 40 16Q58 16 58 32Z\"/><path d=\"M20 35Q17 26 25 26Q39 22 55 26Q62 26 60 35Q40 31 20 35Z\"/><path stroke-width=\"1.3\" d=\"M24 29V33M28 28V32M32 27V32M36 27V31M40 27V31M44 27V31M48 27V32M52 28V32M56 29V33M29 43L34 42M46 42L51 43M37 53Q40 55 43 53M32 69V74M48 69V74M36 16L33 12M39 16L39 9M42 16L45 11M44 16L50 14\"/><path stroke-width=\"3\" d=\"M32 46V48M48 46V48\"/><path stroke=\"#fff3ea\" stroke-width=\"1\" d=\"M19 53Q16 59 23 59M23 51Q21 56 25 57M58 52Q62 56 56 58M28 60L26 58\"/></g></svg>",topArt="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"390\" height=\"222\" viewBox=\"0 0 390 222\"><path fill=\"#ffbb00\" d=\"M0 34h134v43H0z\"/><path fill=\"#7888fd\" d=\"M88 153L179 53L257 153Z\"/><path fill=\"#ff5860\" d=\"M328 58H355V211H328Z\"/><g stroke=\"#13110f\" stroke-width=\"2\" fill=\"none\"><path d=\"M14 42H113M14 58H113M14 74H113M23 22V100M46 22V100M69 22V100M92 22V100M274 182H390M341 107V222\"/><rect x=\"172\" y=\"32\" width=\"92\" height=\"92\" fill=\"#8aca4e\"/><path d=\"M30 151H115M64 151L38 188L53 210H75L90 188Z M64 151V182\" stroke-width=\"4\"/><circle cx=\"64\" cy=\"186\" r=\"6\"/><path fill=\"#fff3ea\" stroke-width=\"3\" d=\"M24 144h14v14H24zM106 144h14v14H106zM167 27h10v10H167zM259 27h10v10H259zM167 119h10v10H167zM259 119h10v10H259z\"/></g></svg>",lowArt="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"390\" height=\"220\" viewBox=\"0 0 390 220\"><path fill=\"#6dccdb\" d=\"M66 70H275V147H66Z\"/><path fill=\"#ff5860\" d=\"M287 103a48 48 0 0 0 0 96Z\"/><path stroke=\"#121212\" stroke-width=\"4\" fill=\"none\" d=\"M230 12L176 95H281ZM48 183H234M55 220Q140 142 220 220\"/><path fill=\"#fff3ea\" stroke=\"#111\" stroke-width=\"4\" d=\"M40 174h18v18H40zM225 174h18v18H225z\"/><circle cx=\"142\" cy=\"183\" r=\"10\" fill=\"#fff3ea\" stroke=\"#111\" stroke-width=\"4\"/><path fill=\"#ffbb00\" d=\"M329 160h22v22h-22z\"/><path stroke=\"#111\" stroke-width=\"2\" d=\"M311 171h58M340 142v58\"/><path stroke=\"#111\" stroke-width=\"3\" stroke-dasharray=\"3 12\" d=\"M10 37H130M10 52H130M10 67H130M10 82H130M10 97H130M10 112H130\"/></svg>";
for(let n of [...header.children])n.remove();
header.fills=fill(cream);art(header,portrait,11,6,.78,'Mia / illustrated profile');
label(header,'Mia Santos',85,5,162,19,'SemiBold');box(header,'Highlighter',84,33,63,20,lime,12);label(header,'@Ate',91,31,56,16,'SemiBold');label(header,'Family dispatch',85,53,190,13);
let icon=box(header,'Hati',291,23,81,29,sky,20);label(icon,'✦  Hati',0,2,81,17,'SemiBold','CENTER');
for(let [i,p] of frames.entries()){
edge(p,cream,28,7);
function styleTree(n){
if(n.type==='INSTANCE'||n.name==='Route • 1.8 km')return;
if(n.type==='TEXT'){
let ital=n.characters.includes('). ')&&i===16;let st=n.fontName.style;
n.fontName={family:'Jost',style:st==='Bold'?'SemiBold':st==='Semi Bold'?'Medium':'Regular'};n.fills=fill(black);n.lineHeight={unit:'PIXELS',value:Math.round(n.fontSize*1.19)};
if(ital)n.setRangeFontName(n.characters.indexOf('). ')+3,n.characters.lastIndexOf('. '),{family:'Jost',style:'Italic'});
return}
if(n.type!=='FRAME')return;
if(n.name==='Mark'){edge(n,sun,17,5);for(let v of n.findAll(o=>o.type==='VECTOR'))v.fills=fill(black);return}
if(n.name==='Sampaguita Village'){n.fills=fill('F6E8DC')}
else if(n.name==='Lunch dispatch'){edge(n,cream,10,4)}
else if(n.name==='Handle')n.fills=fill(black)
else if(n.name==='Assignment'||n.name==='Step')n.fills=fill(lime)
else if(n.name==='Family chat')edge(n,'FFF9F4',8,0)
else if(n.name==='Time receipt')edge(n,sky,9,5)
else if(n.name==='Home'||n.name==='Nico’s school')edge(n,n.name==='Home'?lime:sun,6,2)
else if(n.name==='Everyone'||n.name==='Ate')edge(n,n.children[1].characters==='Current'?lime:cream,9,4)
else if(n.height<=54){let color=/Decline|Pass/.test(n.name)?red:/Split|Ask everyone|Rules|breakdown/.test(n.name)?sky:/Back|Restart|Quick guide|Skip intro/.test(n.name)?cream:sun;edge(n,color,8,3)}
else edge(n,/family$|rule$|privacy$/.test(n.name)?lime:cream,9,3);
for(let c of n.children)styleTree(c)}
for(let n of p.children)styleTree(n);
if(i===11||i===12){
art(p,topArt,0,0,1,'Shapes / top');art(p,lowArt,0,624,1,'Shapes / bottom');let sk=p.children.find(n=>n.name.includes('Skip intro'));sk.y=549;
let a=art(p,portrait,146,225,1.22,'Mia');a.opacity=i===11?0:1;
let m=p.children.find(n=>n.name==='Mark');if(i===12){m.rescale(.52);m.x=222;m.y=283}
let title=p.children.find(n=>n.name==='Hati');title.y=345;
p.children.find(n=>n.name==='ATE ON CALL').y=422;
let sub=label(p,'A family favor, already assigned.',20,480,350,19,'Medium','CENTER');sub.opacity=i===11?0:1
}
if(i<2){
let map=p.children[1];map.x=14;map.y=83;map.rescale(360/390);map.resize(360,182);edge(map,'FFEED8',9,2);
let q=p.children[2];q.rescale(360/390);q.x=14;q.y=254;q.resize(360,501);
let chat=q.children.find(n=>n.name==='Family chat');chat.children[0].characters='MAMA   /   10:15 AM';
let stats=q.children.filter(n=>n.type==='TEXT'&&n.y>270&&n.y<312);for(let [k,n] of stats.entries()){n.textAlignHorizontal='CENTER';n.x=18+(k%3)*110;n.resize(100,1);if(k<3){let tile=edge(box(q,'Metric',n.x,n.y-5,100,34,cream),cream,6,2);q.insertChild(0,tile)}else n.y+=5}
}
if(i>=2&&i<8){for(let n of p.children){if(n.y>=690)n.y-=66;else if(n.y>=610)n.y-=25}}
}
const navLinks=[];
for(let [i,p] of frames.slice(0,8).entries()){
let bar=edge(box(p,'Navigation',14,773,360,53,cream),cream,27,3);
let selected=i===2||i===3?2:1;
for(let j=0;j<3;j++){let item=box(bar,['Guide','Dispatch','Rules'][j],7+j*115,4,115,45,cream,22);
item.fills=[];if(selected===j){let sw=box(item,'Marker',19,17,79,19,sun,9);sw.rotation=-6;let sw2=box(item,'Marker',26,8,64,17,sun,9);sw2.rotation=-10}
art(item,'<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path fill="#13110f" fill-rule="evenodd" d="'+['M1 3H8L10 5L12 3H19V17H12L10 19L8 17H1ZM9 6V16H11V6Z','M0 10L10 1L20 10H17V18H12V12H8V18H3V10Z','M1 4H19V6H1ZM1 14H19V16H1ZM4 2H9V8H4ZM11 12H16V18H11Z'][j]+'"/></svg>',48,1,.9,'Icon');
label(item,item.name,0,21,115,14,'Medium','CENTER');let d=[13,i%2,2+i%2][j];if(d!==i)navLinks.push([item,d])}}
for(let [b,d] of navLinks){if(!(await b.getInteractionsAsync()).length)await b.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[{type:'NAVIGATE_TO',destinationId:frames[d].id,transition:{type:'INSTANT'}}]})}
for(let p of frames.slice(0,2)){let q=p.children.find(n=>n.name==='Lunch dispatch');let tiles=q.children.filter(n=>n.name==='Metric');for(let [i,k] of ['1.8 km','45 min','₱0','Distance','Total time','Task pay'].entries()){let n=q.children.find(v=>v.name===k);n.x=18+i%3*110;n.y=i<3?279:311;if(i<3){tiles[i].x=n.x;tiles[i].y=274}}}
for(let p of frames.slice(4,8)){for(let n of p.children)if(n.type==='TEXT'&&n.y===591)n.y=597}
let showcase=box(page,'Hati  /  Three-screen showcase',-1590,-1100,1420,1060,'FFBD05');
let lines='';for(let y=5;y<1060;y+=25)lines+='M0 '+y+'h1420';
let dots=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="1420" height="1060"><path stroke="#453821" stroke-width="3" stroke-dasharray="3 22" d="'+lines+'"/></svg>');showcase.appendChild(dots);dots.x=0;dots.y=0;dots.name='Dot grid';
for(let [i,j] of [0,12,2].entries()){let copy=frames[j].clone();showcase.appendChild(copy);copy.x=68+447*i;copy.y=i===1?55:148;for(let n of [copy,...copy.findAll(v=>v.type==='FRAME')]){for(let entry of await n.getInteractionsAsync())await n.removeInteractionAsync({interactionId:entry.id})}}
const sourceBar=frames[0].children.find(n=>n.name==='Navigation');
let variants=[];
for(let [j,title] of ['Guide','Home','Rules'].entries()){
for(let state of ['Rest','Hover','Current','CurrentHover']){
let v=figma.createComponent();v.name='Tab='+title+', State='+state;v.resize(112,46);v.x=120*j;v.y=55*(variants.length%4);variants.push(v);
let hover=state.includes('Hover'),active=state.startsWith('Current');
v.fills=fill(hover?sky:active?sun:cream);v.cornerRadius=5;
if(active||hover){v.strokes=fill(black);v.strokeWeight=2;v.strokeAlign='INSIDE'}
let ic=sourceBar.children[j].children.find(n=>n.name==='Icon').clone();v.appendChild(ic);ic.x=47;ic.y=4;
label(v,title,0,23,112,15,active?'Bold':'Medium','CENTER');
if(active)box(v,'Current tab',39,42,34,2,black)
}}
let set=figma.combineAsVariants(variants,page);set.name='Bottom navigation / State';set.x=-670;set.y=120;set.resize(360,222);set.fills=fill(cream);
for(let j=0;j<12;j+=2){let n=variants[j];if(!(await n.getInteractionsAsync()).length)await n.createInteractionAsync({trigger:{type:'ON_HOVER'},actions:[{type:'CHANGE_TO',destinationId:variants[j+1].id,transition:{type:'INSTANT'}}]})}
const presentation=page.children.find(n=>n.name.includes('Three-screen'));
for(let p of [...frames.slice(0,8),...presentation.children.filter(n=>n.type==='FRAME'&&n.width===390)]){
let bar=p.children.find(n=>n.name==='Navigation');if(!bar)continue;
bar.cornerRadius=10;bar.y=770;bar.resize(360,60);
for(let [j,n] of bar.children.entries()){
let selected=n.children.some(v=>v.name==='Marker');for(let v of [...n.children])v.remove();
n.resize(112,46);n.x=8+j*116;n.y=7;n.cornerRadius=5;n.name=['Guide','Home','Rules'][j];
let instance=variants[j*4+(selected?2:0)].createInstance();n.appendChild(instance);instance.x=0;instance.y=0;
}}
let interactive=[];
function act(p,title,y,index,color=sun,x=22,w=346){let b=edge(box(p,title,x,y,w,51,color),color,7,3);label(b,title,1,13,w-2,17,'SemiBold','CENTER');interactive.push([b,index]);return b}
function extra(title,k,h,d){
let p=edge(box(page,title,(frames.length-17)*465,3780,390,844,cream),cream,28,7);frames.push(p);let a=header.createInstance();p.appendChild(a);a.x=0;a.y=0;
label(p,k,22,105,346,15,'SemiBold');label(p,h,22,143,346,30,'SemiBold');label(p,d,22,203,343,18,'Regular');return p}
for(let p of frames.slice(8,11)){let b=p.children.find(n=>n.name==='Time receipt');b.resize(346,210);b.children[0].y=12;b.children[1].y=32;b.children[2].y=96;act(b,'Compare your options  →',139,17,cream,14,318)}
let compare=extra('12 / Compare choices','LUNCH DELIVERY    /    45 MINUTES','Who takes the time?','Compare the same errand three ways. Tap a row to preview its receipt.');
for(let [j,[title,amount,msg,color]] of [['Accept',45,'You handle all three steps.',sun],['Split',15,'Someone still needs to volunteer for 30 min.',sky],['Decline',0,'Your family needs another plan.',red]].entries()){
let b=edge(box(compare,title,22,290+116*j,346,102,cream),cream,8,3);interactive.push([b,8+j]);label(b,title,13,7,150,18,'SemiBold');label(b,amount+' min for you  →',140,7,192,17,'SemiBold','RIGHT');let bar=edge(box(b,'Minutes',14,39,316,14,cream),cream,3,0);if(amount)box(bar,'Mia’s time',2,2,312*amount/45,10,color);label(b,msg,13,60,322,15,'Regular')}
act(compare,'Practice saying no  →',658,18);act(compare,'Finish & read course notes',726,14,sky);
let speak=extra('13 / Practice a reply','FAMILY CHAT    /    PRACTICE','What would you say?','You have class at noon. You can decline without explaining or ask the family to make another plan.');
let msg=['Ma, I can’t take this one today.','Ma, may klase ako. Can someone else bring Nico’s lunch?'];
for(let j=0;j<2;j++){let b=edge(box(speak,'Reply '+(j+1),22,320+j*151,346,130,j?sky:sun),j?sky:sun,8,4);label(b,j?'Ask for help  →':'Set a limit  →',15,13,310,17,'SemiBold');label(b,'“'+msg[j]+'”',15,49,310,18,'Regular');interactive.push([b,19+j])}
label(speak,'Private practice. No message will be sent.',22,639,346,16);act(speak,'Back to comparison',748,17,cream);
for(let j=0;j<2;j++){let p=extra('Reply / '+(j?'Ask for help':'Set a limit'),'REPLY PREVIEW    /    UNSENT','Your time matters','“'+msg[j]+'”');let b=edge(box(p,'Reflection',22,328,346,194,lime),lime,8,4);label(b,j?'Who finds a volunteer?':'Is a reason required?',16,16,316,21,'SemiBold');label(b,j?'You named a conflict and opened the request to others. If you still have to find a replacement, coordinating the errand remains your job.':'You kept your reply short. Your family may still want an explanation. What would it feel like if “I can’t” were enough?',16,60,310,17,'Regular');
label(p,'This preview stays in the prototype.',22,555,340,16);act(p,'Try another reply',617,18,sky);act(p,'See declined receipt',681,10,cream);act(p,'Finish & read course notes',745,14)}
for(let [b,i] of interactive){if(!(await b.getInteractionsAsync()).length)await b.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[{type:'NAVIGATE_TO',destinationId:frames[i].id,transition:{type:'INSTANT'}}]})}
for(let p of frames.slice(8,11)){let b=p.children.find(n=>n.name==='Time receipt');b.y=280;for(let n of p.children)if(n.y===508)n.y=514}
let guideCopy=frames[13].children.find(n=>n.name.startsWith('After your receipt'));guideCopy.characters='On your receipt, compare choices, practice a reply or finish with the course readings.';
let homeHint=frames[13].findOne(n=>n.type==='TEXT'&&n.name==='Check the route');homeHint.characters='Home · Check the route';
for(let n of set.children){for(let c of n.children){if(c.type==='TEXT')c.y=20;if(c.name==='Current tab')c.y=40}}
const coverBoard=page.children.find(n=>n.name.includes('Three-screen'));
let allScreens=[...frames,...coverBoard.children.filter(n=>n.type==='FRAME'&&n.width===390)];
function position(n,x,y,w,h){n.x=x;n.y=y;if(w)n.resize(w,h||n.height)}
function type(n,size,weight='Regular',line=Math.round(size*1.25)){n.fontName={family:'Jost',style:weight};n.fontSize=size;n.lineHeight={unit:'PIXELS',value:line}}
function center(b){if(b.children.length===1&&b.children[0].type==='TEXT'){let t=b.children[0];type(t,16,'SemiBold',20);position(t,0,Math.round((b.height-20)/2),b.width);t.textAlignHorizontal='CENTER'}}
for(let [index,p] of allScreens.entries()){
let i=index<21?index:[0,12,2][index-21],c=[...p.children];
if(i===11||i===12){
for(let v of c.slice(4,6))v.remove();
art(p,"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"390\" height=\"172\" viewBox=\"0 0 390 172\"><g stroke=\"#13110f\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path fill=\"#71cedc\" d=\"M-18 0H84V44Q84 107 20 107H-18Z\"/><path fill=\"#ff9394\" d=\"M294 -15H408V67H294Z\"/><circle cx=\"84\" cy=\"62\" r=\"34\" fill=\"#ffe000\"/><path fill=\"#fff3ea\" d=\"M286 23L336 108H236Z\"/><path d=\"M84 30V94M52 62H116M61 39L107 85M61 85L107 39M252 81H320M268 54H304\" fill=\"none\"/><path fill=\"#e2f56c\" d=\"M168 7L195 34L222 7L195 -20Z\"/><path d=\"M143 91Q144 108 161 109Q144 110 143 127Q142 110 125 109Q142 108 143 91Z\" fill=\"#13110f\"/><path d=\"M354 113V139M341 126H367\" stroke-width=\"4\"/></g><path d=\"M15 128h64M15 141h64M15 154h64M317 12h57M317 25h57M317 38h57\" fill=\"none\" stroke=\"#13110f\" stroke-width=\"3\" stroke-dasharray=\"3 10\"/></svg>",0,0,1,'Confetti / top');art(p,"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"390\" height=\"172\" viewBox=\"0 0 390 172\"><g transform=\"rotate(180 195 86)\"><g stroke=\"#13110f\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path fill=\"#e2f56c\" d=\"M-18 0H84V44Q84 107 20 107H-18Z\"/><path fill=\"#71cedc\" d=\"M294 -15H408V67H294Z\"/><circle cx=\"84\" cy=\"62\" r=\"34\" fill=\"#ff9394\"/><path fill=\"#fff3ea\" d=\"M286 23L336 108H236Z\"/><path d=\"M84 30V94M52 62H116M61 39L107 85M61 85L107 39M252 81H320M268 54H304\" fill=\"none\"/><path fill=\"#e2f56c\" d=\"M168 7L195 34L222 7L195 -20Z\"/><path d=\"M143 91Q144 108 161 109Q144 110 143 127Q142 110 125 109Q142 108 143 91Z\" fill=\"#13110f\"/><path d=\"M354 113V139M341 126H367\" stroke-width=\"4\"/></g><path d=\"M15 128h64M15 141h64M15 154h64M317 12h57M317 25h57M317 38h57\" fill=\"none\" stroke=\"#13110f\" stroke-width=\"3\" stroke-dasharray=\"3 10\"/></g></svg>",0,672,1,'Confetti / bottom');
let [mark,title,sub,skip,,,face,tag]=c;
face.rescale(124/face.width);position(face,133,186);
mark.rescale(44/mark.width);position(mark,i===12?226:173,i===12?264:226);mark.cornerRadius=12;
p.appendChild(mark);
position(title,0,320,390);type(title,78,'Bold',88);title.letterSpacing={unit:'PIXELS',value:-3};
let tape=box(p,'Title strip',111,421,168,36,sun,8);p.insertChild(0,tape);tape.opacity=i===12?1:0;
position(sub,0,429,390);type(sub,16,'SemiBold',20);sub.letterSpacing={unit:'PIXELS',value:2};
position(tag,20,488,350);type(tag,20,'Medium',26);
position(skip,103,566,184,52);center(skip);
continue}
if(i<2){
let q=c[2],v=[...q.children];position(c[1],16,88,358,180);position(q,16,254,358,500);position(c[3],16,770,358,58);
for(let j=0;j<3;j++){let x=17+111*j;position(v[j],x,260,102,36);position(v[9+j*2],x,265,102);position(v[10+j*2],x,303,102);type(v[10+j*2],14,'Medium',17)}
position(v[3],158,10,42,4);position(v[4],17,31,150,28);position(v[5],244,23,97,44);center(v[5]);
position(v[6],17,77,324);type(v[6],28,'SemiBold',35);
position(v[7],17,116,324);type(v[7],15,'Regular',19);
position(v[8],17,150,324,94);let msg=v[8].children;position(msg[0],14,12,296);type(msg[0],13,'SemiBold',16);position(msg[1],14,35,296);type(msg[1],16,'Regular',21);
position(v[15],17,334,324,44);position(v[16],17,390,324,46);position(v[17],17,448,156,44);position(v[18],185,448,156,44);
for(let n of v.slice(15))center(n);continue}
position(c[1],22,109,346);type(c[1],14,'SemiBold',18);c[1].letterSpacing={unit:'PIXELS',value:1};
position(c[2],22,139,346);type(c[2],30,'SemiBold',38);
position(c[3],22,188,346);type(c[3],17,'Regular',22);
for(let n of c.slice(4))if(n.type==='FRAME'&&n.height<=53)center(n);
if(i<8){position(c.at(-1),16,770,358,58);
if(i<4){position(c[4],22,270,346,139);position(c[5],22,429,346,139);position(c[6],22,601,346);position(c[7],22,690,346,52)}
else {for(let j=0;j<3;j++)position(c[4+j],22,266+j*100,346,84);position(c[7],22,574,346);position(c[8],22,624,346,52);position(c[9],22,691,346,52)}
}
if(i>=8&&i<=10){position(c[4],22,262,346,210);position(c[5],22,500,346);position(c[6],22,544,346);position(c[9],22,628,346,52);position(c[7],22,696,346,52);position(c[8],22,764,346,52)}
if(i===13){for(let j=0;j<3;j++){let item=c[4+j];position(item,22,276+j*120,346,104);position(item.children[2],58,14,270);position(item.children[3],58,43,270)}
position(c[7],22,649,346);type(c[7],16,'Regular',21);position(c[8],22,756,346,56);center(c[8])}
if(i>=14&&i<=16){let y=254;for(let [j,b] of c.slice(4,7).entries()){let height=[[133,143,146],[163,163,103],[135,135,150]][i-14][j];position(b,22,y,346,height);if(b.children.length===3)b.children[2].y=height-26;y+=height+15}position(c[7],22,720,346,48);position(c[8],22,782,346,44);center(c[7]);center(c[8])}
if(i===17){for(let j=0;j<3;j++)c[4+j].y=268+j*122;c[7].y=685;c[8].y=753}
if(i===18){c[4].y=295;c[5].y=449;c[6].y=620;c[7].y=753}
if(i>=19){c[4].y=285;c[5].y=514;c[6].y=617;c[7].y=685;c[8].y=753}
}
header.resize(390,84);let hc=header.children;position(hc[0],16,12);position(hc[1],90,8);position(hc[2],89,35);position(hc[3],96,33);position(hc[4],90,56);position(hc[5],293,27);
box(header,'Header divider',16,82,358,1,'BCAFA4');
for(let st of ['Regular','Semi Bold','Bold'])await figma.loadFontAsync({family:'Inter',style:st});
for(let [index,p] of allScreens.entries()){
let i=index<21?index:[0,12,2][index-21];
if(i===11){let b=p.children.find(n=>n.name==='Mark');b.rescale(84/b.width);b.x=153;b.y=355}
if(i<2){let q=p.children[2];for(let [j,v] of q.children.entries()){if(j===3)continue;v.y-=j>=15?7:4}
q.children[5].y=19;q.children[4].y=27}
if(i>=2&&i<8||i<2){let nav=p.children.find(n=>n.name==='Navigation');for(let [j,b] of nav.children.entries()){b.x=7+116*j;b.y=6}}
for(let t of p.findAll(n=>n.type==='TEXT'&&/[₱→←]/.test(n.characters))){
for(let m of t.characters.matchAll(/[₱→←]/g))t.setRangeFontName(m.index,m.index+1,{family:'Inter',style:'Semi Bold'})}
}
{
const changed=new Set(),made=[];
const backAction={type:'GO_BACK'};
const gotoFrame=f=>({type:'NAVIGATE_TO',destinationId:f.id,transition:{type:'INSTANT'}});
async function actionFor(node,action,trigger={type:'ON_CLICK'}){
let old=(await node.getInteractionsAsync()).find(r=>r.trigger.type===trigger.type);
if(old)await node.replaceActionAsync({interactionId:old.id,index:0,action});
else await node.createInteractionAsync({trigger,actions:[action]});
changed.add(node.id)}
function renameButton(b,s){b.name=s;let t=b.children.find(v=>v.type==='TEXT');t.characters=s;t.name=s}
function duplicate(src,name,x,y){let f=src.clone();page.appendChild(f);f.name=name;f.x=x;f.y=y;made.push(f.id);return f}
let help=duplicate(frames[13],'Guide / Resume current screen',1395,-1100);
let ret=help.children.at(-1);renameButton(ret,'Return to where I was');await actionFor(ret,backAction);
for(let f of frames.slice(0,8)){let bar=f.children.find(n=>n.name==='Navigation');await actionFor(bar.children[0],gotoFrame(help))}
let cmp=frames[17];
cmp.children[3].characters='Tap any option to preview its impact. Your original response stays the same.';
cmp.children[7].y=636;cmp.children[8].y=699;
let rb=cmp.children[8].clone();cmp.appendChild(rb);rb.y=762;rb.fills=fill(cream);renameButton(rb,'Back to my receipt');await actionFor(rb,backAction);
for(let j=0;j<3;j++){
let f=duplicate(frames[8+j],'Preview only / '+['Accept','Split','Decline'][j],465*j,4750);
let c=[...f.children];c[1].characters='WHAT IF    /    PREVIEW ONLY';c[2].characters=['If I accept','If I split the work','If I decline'][j];
c[3].characters=['I would pack the lunch, make the trip and find Nico before noon.','I would pack the lunch. Someone else would need to volunteer for the trip.','I would keep the time free. My family would need another plan.'][j];
c[4].children[0].characters='MY TIME IN THIS SCENARIO';c[4].children[3].remove();c[4].resize(346,136);
c[5].y=440;c[6].y=493;c[5].characters=['What gets postponed?','Who finds a volunteer?','Who takes over?'][j];
c[6].characters=['A trip that takes 20 minutes can cost Mia 45. What might she need to move or cancel to fit it in?','Sharing the trip saves 30 minutes. If Mia has to find someone, the time she spends arranging help still goes uncounted.','Declining keeps Mia’s time free. The work remains. Who else could take responsibility for it?'][j];
c[7].remove();c[8].remove();c[9].y=743;renameButton(c[9],'Return to comparison');await actionFor(c[9],backAction);
label(f,'Your original response is unchanged.',22,662,346,16,'Medium','CENTER');
await actionFor(cmp.children[4+j],gotoFrame(f))
}
await actionFor(frames[18].children.at(-1),backAction);
for(let f of frames.slice(19,21)){let c=[...f.children];c[6].y=680;renameButton(c[6],'Back to reply choices');await actionFor(c[6],backAction);c[7].remove()}
for(let [j,n] of frames[16].children.slice(4,6).entries()){
let t=n.children[2];t.fontSize=13;t.textDecoration='UNDERLINE';t.y=n.height-32;await actionFor(n,{type:'OPEN_URL',url:j?'https://doi.org/10.4324/9781315720111':'https://doi.org/10.7551/mitpress/11805.001.0001',openInNewTab:true})}
frames[16].children[3].characters='Select a reading to open its source.';
let timerTarget=frames[12];let auto=(await timerTarget.getInteractionsAsync()).find(t=>t.trigger.type==='AFTER_DELAY');await timerTarget.updateInteractionAsync({interactionId:auto.id,trigger:{type:'AFTER_DELAY',delay:1.65}});
for(let f of frames.slice(11,13)){
function unique(parent){let seen={};for(let n of parent.children){let key=n.name;seen[key]=(seen[key]||0)+1;if(seen[key]>1)n.name=key+' '+seen[key];if(n.type==='FRAME'||n.type==='GROUP')unique(n)}}
unique(f)}
for(let f of frames.slice(8,11)){let c=f.children;c[5].characters='“Ate, ikaw na lang.”';c[6].characters='What would you put aside? A timer counts the trip. It can’t measure how hard it is to say no.'}

}
frames=page.children.filter(n=>n.type==='FRAME'&&n.width===390);
{
const scenes=[["MIA’S MEMORY   /   FICTION","Same missing lunch","“When I was Nico’s age, I left my lunch on the kitchen table, too.”",["THEN   /   MAMA TO MIA","“Kaya mo na ’yan, anak. Use your allowance for lunch today.”"],["TODAY   /   MAMA TO MIA","“Ate, naiwan ni Nico ang baon niya. Can you bring it to school?”"],["MIA","“I wanted him to eat. I just wished someone had come for me, too.”"]],["FAMILY CHAT   /   TRY BOTH","Now you’re Mama","Rewind to the moment before Mama sent the request. Which message would you put in the family chat?",["Ask Ate to arrange it","“Ate, kung busy ka, can you find someone to bring Nico’s lunch?”"],["Ask the whole family","“Sino ang may oras? I’ll check the replies and make sure Nico gets lunch.”"]],["ONE POSSIBLE OUTCOME","Ate still coordinates","Mia can stay in class, but her phone keeps lighting up.",["MIA   /   10:17 AM","“Pa, can you bring the lunch? I’ll send you the gate number.”"],["PAPA   /   10:22 AM","“Okay. Can you also tell Nico where to meet me?”"],["WHO FOLLOWED UP?","Papa makes the trip. Mia still finds a driver, sends directions and contacts Nico. None of that appears on her travel receipt."]],["ONE POSSIBLE OUTCOME","Mama follows up","Mia can decide whether she has time to answer.",["PAPA   /   10:17 AM","“I’m passing the school. I can take the lunch.”"],["NICO   /   10:22 AM","“I’ll meet Papa at the gate. I’ll set a reminder to pack my lunch tomorrow.”"],["WHO FOLLOWED UP?","Mama checks the replies. Nico takes a step toward preventing a repeat. Who could take the next turn so Mama gets a break, too?"]]];
let family=scenes.map(([k,title,d,...parts],i)=>{
let p=edge(box(page,'Family / '+title,465*i,5700,390,844,cream),cream,28,7);
let a=header.createInstance();p.appendChild(a);a.x=0;a.y=0;
label(p,k,22,106,346,14,'SemiBold');label(p,title,22,137,350,29,'SemiBold');label(p,d,22,188,346,17,'Regular');
parts.forEach(([s,body],j)=>{let option=i===1,meta=j===2,y=option?300+159*j:[262,391,520][j];
let q=edge(box(p,s,22,y,346,option?139:meta?153:112,cream),option?(j?sky:sun):meta?lime:cream,10,3);
label(q,s,16,12,312,option?19:14,'SemiBold');label(q,body,16,option?48:39,314,option?17:16,'Regular')});
if(i===1)label(p,'You can try both versions. Nothing is sent.',22,639,346,16,'Regular');
return p});
async function link(n,dest){
let old=(await n.getInteractionsAsync()).find(r=>r.trigger.type==='ON_CLICK');let action=dest?{type:'NAVIGATE_TO',destinationId:dest.id,transition:{type:'INSTANT'}}:{type:'GO_BACK'};
if(old)await n.replaceActionAsync({interactionId:old.id,index:0,action});else await n.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[action]})}
async function action(p,s,y,dest,color){let b=edge(box(p,s,22,y,346,50,cream),color,8,3);label(b,s,0,13,346,17,'SemiBold','CENTER');await link(b,dest)}
for(let f of frames.slice(8,11)){let btn=f.children.find(n=>n.name.startsWith('Finish'));btn.children[0].characters='Hear Mia’s side';btn.name='Hear Mia’s side';await link(btn,family[0])}
for(let i of [13,21]){frames[i].children[7].characters='After your choice, hear Mia’s side and try writing the request from Mama’s perspective.'}
await action(family[0],'Try Mama’s role',696,family[1],sun);
await action(family[0],'Go to course notes',762,frames[14],cream);
for(let i=0;i<2;i++)await link(family[1].children[i+4],family[2+i]);
await action(family[1],'Read Mia’s memory again',696,family[0],cream);await action(family[1],'Go to course notes',762,frames[14],cream);
for(let i of [2,3]){
await action(family[i],'Try the other message',696,family[5-i],sky);
await action(family[i],'Finish & read course notes',762,frames[14],sun)}
frames[14].children[4].children[1].characters='Why is a daughter praised for managing alone, then expected to make sure her brother never has to?';
frames[15].children[6].children[1].characters='If Mia stays home but arranges every step, whose work does the receipt miss?';
frames.push(...family)
}
{
for(let [j,p] of frames.slice(26,29).entries()){
let head=p.children[0];let h=head.detachInstance();let parts=h.children;
parts[0].remove();parts[1].characters='Santos family';parts[3].characters='Chat';parts[4].characters='Alternate scene';
let badge=edge(box(h,'Family initials',18,13,56,56,sky),sky,28,0);label(badge,'SF',0,11,56,24,'Bold','CENTER')}
for(let i of [13,21])frames[i].children[7].characters='After your choice, hear Mia’s side and try asking for help from Mama’s perspective.'
}
{
let start=frames[13],help=frames[21],added=[];
function fresh(name,i){let f=edge(box(page,name,465*(i%4),6650+938*Math.floor(i/4),390,844,cream),cream,28,7);let a=header.createInstance();f.appendChild(a);a.x=0;a.y=0;added.push(f);return f}
let practice=['Choose','Accept','Split','Decline'].map((s,i)=>fresh('Tutorial 2 / '+s,i));
let end=fresh('Tutorial 3 / Getting around',4),buttons=fresh('Guide / Request buttons',5),results=fresh('Guide / After a decision',6);
for(let f of [start,help])for(let n of [...f.children].slice(1))n.remove();
start.name='Tutorial 1 / Meet Mia';help.name='Guide / Button directory';
function top(p,i,title,desc){
label(p,i?'TUTORIAL    /    '+i+' OF 3':'QUICK GUIDE    /    BUTTONS',22,103,283,14,'SemiBold');
if(i)for(let k=1;k<=3;k++)box(p,'Step '+k,268+35*(k-1),110,29,7,k<=i?black:'CFBFB4',3);
label(p,title,22,141,346,29,'SemiBold');label(p,desc,22,193,345,17,'Regular')}
function note(p,y,h,title,body,color=cream){let b=edge(box(p,title,22,y,346,h,color),color,9,3);label(b,title,15,12,316,18,'SemiBold');label(b,body,15,42,316,16,'Regular');return b}
async function bind(b,to){await b.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[to?{type:'NAVIGATE_TO',destinationId:to.id,transition:{type:'INSTANT'}}:{type:'GO_BACK'}]})}
async function btn(p,y,title,to,color=sun,x=22,w=346){let b=edge(box(p,title,x,y,w,52,color),color,8,3);label(b,title,0,14,w,17,'SemiBold','CENTER');await bind(b,to)}
top(start,1,'You’re Mia, the eldest.','Mama wants you to bring your brother his lunch. The app has already assigned it to you. You still get to decide.');
note(start,286,114,'Read the family chat','See who needs help and what they’re asking you to do.',sky);
note(start,418,115,'Check the time','See time breakdown shows how long packing, travel and handover take.');
note(start,551,106,'Try it first','Practice takes about a minute. Nothing you try here is saved.',lime);
await btn(start,684,'Try the buttons',practice[0]);await btn(start,752,'Skip tutorial and start',frames[0],cream);
let choices=['Accept request','Split the work','Decline'],explain=['Take all three steps yourself.','Offer to pack lunch and ask for help.','Leave the errand for someone else.'],feedback=['Practice only','45 min for Mia','15 min for Mia','0 min for Mia'],detail=['Try a button to see what changes. You can try all three.','You pack, travel and find Nico. In the simulation, this goes on your receipt.','You offer to pack. Someone still needs to volunteer for the 30-minute trip and handover.','You keep your time free. You can say no without giving a reason.'];
for(let [j,p] of practice.entries()){
top(p,2,'Try a response','Sample errand · Bring Nico his lunch. Choose a button to preview its effect.');
for(let [k,s] of choices.entries()){let b=note(p,263+97*k,82,(j===k+1?'Selected · ':'')+s,explain[k],[sun,sky,red][k]);if(j!==k+1)await bind(b,practice[k+1]);else b.strokeWeight=4}
note(p,567,117,feedback[j],detail[j],j?lime:cream);
await btn(p,710,'Back',start,cream,22,105);await btn(p,710,'Next · Navigation',end,sun,139,229)}
top(end,3,'Find your way','Use the three buttons at the bottom of the request screen.');
note(end,269,107,'Guide','Look up a button, then return to the screen you left.');
note(end,394,107,'Home','Return to the lunch request under your current rule.');
note(end,519,123,'Rules','Switch from “Ate first” to “Ask everyone.” Volunteer means yes and Pass means no.',lime);
label(end,'Your first decision starts on the next screen.',22,670,346,16,'Regular');
await btn(end,743,'Back',practice[0],cream,22,105);await btn(end,743,'Start simulation',frames[0],sun,139,229);
top(help,0,'What does this do?','Choose a topic below. Your current request and rule will stay in place.');
note(help,270,110,'Home','Return to the request. Check the map and read the family message.');
note(help,400,110,'Rules','Choose who gets asked first. Tap a rule to see the request under that setting.');
await btn(help,550,'How to answer a request',buttons,sky);await btn(help,616,'What happens after I choose?',results,sky);await btn(help,746,'Return to where I was',null);
top(buttons,0,'Request buttons','See time breakdown opens the list of steps behind the 45-minute estimate.');
top(results,0,'After your choice','Your receipt shows how many minutes you offered. The app never contacts anyone.');
for(let [p,list] of [[buttons,[['Accept request or Volunteer','Take the entire errand. The receipt shows 45 minutes of your time.'],['Split the work','Review the steps. Propose this split offers 15 minutes and asks for help with the remaining 30.'],['Decline or Pass','Keep your time free. You can explore other choices on the receipt.']]],[results,[['Compare your options','Preview another choice without changing your answer. Practice saying no tries a private reply.'],['Hear Mia’s side','Read her memory, then choose a message as Mama. Course notes lead to the readings.'],['Try again or Restart','Replay the request under the named rule to explore a different outcome.']]]]){
for(let [j,[s,d]] of list.entries())note(p,265+j*149,131,s,d,j===1?lime:cream);await btn(p,745,'Back to button guide',null)}
frames.push(...added)
}
{
const quick=['Meet Mia','Lunch request','Mia delivers','Mama asks'].map((s,i)=>{
let f=edge(box(page,'Quick / '+s,i*465,8540,390,844,cream),cream,28,7);let a=header.createInstance();f.appendChild(a);a.x=0;a.y=0;
let step=Math.min(i+1,3);label(f,['HOW TO PLAY','FAMILY CHAT','FINISHED','FINISHED'][i]+'    /    '+step+' OF 3',22,109,240,14,'SemiBold');
for(let k=0;k<3;k++)box(f,'Progress',266+35*k,116,29,7,k<step?black:'CFBFB4',3);return f});
function heading(f,s){label(f,s,22,158,346,29,'Bold')}
function copy(f,y,s){label(f,s,22,y,346,19,'Regular')}
function card(f,y,h,title,body,color){let n=edge(box(f,title,22,y,346,h,color),color,10,4);label(n,title,16,14,314,20,'SemiBold');label(n,body,16,51,314,18,'Regular')}
async function tap(f,y,s,d,c=sun){let n=edge(box(f,s,22,y,346,56,c),c,9,3);label(n,s,0,14,346,18,'SemiBold','CENTER');await n.createInteractionAsync({trigger:{type:'ON_CLICK'},actions:[{type:'NAVIGATE_TO',destinationId:d.id,transition:{type:'INSTANT'}}]})}
let [intro,ask,yes,no]=quick;
heading(intro,'You’re Mia, the eldest.');
copy(intro,226,'You’re about to study when a message from Mama pops up. Your brother forgot his lunch.'); 
card(intro,365,174,'One request. One decision.','Read Mama’s message and pick one of two replies. You’ll see who takes on the work and how much time it costs.',sky);
copy(intro,592,'There’s no score. Your reply stays in this fictional family chat.');
await tap(intro,729,'Read Mama’s message →',ask);
heading(ask,'Bring Nico his lunch');
card(ask,225,148,'Mama  ·  Before noon','“Ate, naiwan ni Nico ang baon niya. Can you bring it to school?”',lime);
copy(ask,416,'Hati already assigned this to you. It takes 45 minutes to pack, travel and find Nico.');
label(ask,'How do you reply?',22,570,346,21,'SemiBold');
await tap(ask,632,'I’ll bring it.',yes);await tap(ask,712,'I can’t. Please ask everyone.',no,sky);
for(let f of [yes,no]){
let y=f===yes;
heading(f,y?'You take the trip.':'Mama asks the family.');
card(f,226,157,y?'45 minutes of your time':'0 minutes of delivery time',y?'You pack for 15 minutes, travel for 20 and spend 10 finding Nico. Studying waits.':'You keep studying. Mama checks who can go and follows up. The delivery is still open.',y?sun:sky);
copy(f,429,y?'You wanted to help Nico. But why did the app pick you before it checked who was free?':'Saying no moved the planning to Mama. Who else could take a turn organizing care?');
label(f,'Helping can be a choice. Being the eldest daughter shouldn’t make it automatic.',22,574,346,18,'SemiBold');
await tap(f,670,'Why this matters · Course notes',frames[14]);await tap(f,748,'Optional · Explore the full app',frames[13],cream)}
let timer=(await frames[12].getInteractionsAsync()).find(i=>i.trigger.type==='AFTER_DELAY');await frames[12].replaceActionAsync({interactionId:timer.id,index:0,action:{type:'NAVIGATE_TO',destinationId:intro.id,transition:{type:'DISSOLVE',duration:0.22,easing:{type:'EASE_OUT'}}}});
frames.push(...quick)
}
for(let p of frames.slice(11,13))for(let n of p.findAll(v=>v.type==='FRAME'&&v.name.startsWith('Skip intro')))for(let i of await n.getInteractionsAsync())if(i.trigger.type==='ON_CLICK')await n.replaceActionAsync({interactionId:i.id,index:0,action:{type:'NAVIGATE_TO',destinationId:frames[36].id,transition:{type:'INSTANT'}}});
{
const source=frames[0],p=figma.currentPage;
const color=h=>[{type:'SOLID',color:{r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4),16)/255}}];
for(let style of ['Regular','SemiBold','Bold'])await figma.loadFontAsync({family:'Jost',style});
function panel(parent,x,y,w,h,c,name,r=12){let a=figma.createFrame();parent.appendChild(a);a.resize(w,h);a.x=x;a.y=y;a.name=name;a.fills=color(c);a.cornerRadius=r;return a}
function type(parent,x,y,t,z=18,s='SemiBold'){let n=figma.createText();parent.appendChild(n);n.fontName={family:'Jost',style:s};n.fontSize=z;n.characters=t;n.fills=color('13110F');n.x=x;n.y=y;return n}
let board=panel(p,0,Math.max(...p.children.map(n=>n.y+n.height))+170,1136,924,'FFBD05','Responsive dispatch • Bootstrap / AID',22);
type(board,42,30,'Hati   /   Family dispatch',32,'Bold');type(board,42,86,'768 px and up    •    Two equal columns    /    20 px gutter',18);
let app=panel(board,42,146,772,734,'FFF3EA','Desktop • request',28);app.strokes=color('13110F');app.strokeWeight=2;
function copy(n,x,y){let a=n.clone();app.appendChild(a);a.x=x;a.y=y;return a}
copy(source.children[0],6,6);let map=copy(source.children[1],18,108);map.resize(358,222);
let request=copy(source.children[2],396,108);
let route=panel(app,18,350,358,158,'FFF3EA','Route text alternative');route.strokes=color('13110F');route.strokeWeight=2;
for(let [i,place] of ['Home','Nico’s school'].entries()){type(route,22,14+i*67,i?'DROP-OFF':'PICKUP',14);type(route,22,34+i*67,place,23,'Bold')}
let rule=panel(app,18,528,358,80,'E2F56C','Assignment setting');rule.strokes=color('13110F');rule.strokeWeight=2;type(rule,16,12,'Dispatch rule',15);type(rule,16,34,'Ate first',21,'Bold');
let edit=panel(rule,206,17,136,46,'71CEDC','Change rule',7);edit.strokes=color('13110F');edit.strokeWeight=2;type(edit,18,10,'Change rule',17);
let nav=panel(app,173,643,426,62,'FFF3EA','Navigation states',30);nav.strokes=color('13110F');nav.strokeWeight=2;
for(let [i,t] of ['Guide','Home','Rules','My shift'].entries()){let cell=panel(nav,9+i*103,8,99,46,i===1?'FFE000':'FFF3EA',t,5);let label=type(cell,0,10,t,17,i===1?'Bold':'SemiBold');label.x=(99-label.width)/2;if(i===1)label.textDecoration='UNDERLINE'}
type(board,847,154,'Layout',23,'Bold');type(board,847,204,'Below 768 px\nStack the map above\nthe request. Keep the\nshort story in one column.',17,'Regular');
type(board,847,370,'Keyboard focus',22,'Bold');let ring=panel(board,847,424,228,62,'FFF3EA','3 px focus outline',9);ring.strokes=color('30146D');ring.strokeWeight=3;
let ctl=panel(ring,6,6,216,50,'FFE000','Focused action',6);ctl.strokes=color('13110F');ctl.strokeWeight=2;type(ctl,44,12,'Accept request',18);
type(board,847,518,'44 px minimum target\n3 px focus outline\nUnderline the active tab',17,'Regular');
type(board,847,661,'Reading order',22,'Bold');type(board,847,710,'Route and rule\nFamily message\nTime and task choices',17,'Regular');
board.locked=false;

}
return {checked,createdNodeIds:[set.id,showcase.id,header.id,...frames.map(f=>f.id)]};