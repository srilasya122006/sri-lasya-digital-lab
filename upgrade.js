data.cc.units=[
['Cloud fundamentals and virtualisation','Trace cloud computing from utility computing to shared infrastructure. Compare the roles of provider, consumer and auditor. Review elasticity, resource pooling, vendor lock-in and the ways Xen, VMware and Hyper-V isolate virtual machines.'],
['Cloud models and architectures','Compare the NIST model and Cloud Cube model. Distinguish public, private, hybrid and community deployments. Map infrastructure, platforms and software to IaaS, PaaS and SaaS. Study composability, virtual appliances and browser-based operating systems.'],
['Cloud services and capacity planning','Estimate peak workload, storage and bandwidth before selecting capacity. Compare pods and silos, SaaS and service-oriented architecture. Review Salesforce CRM, identity interoperability and compliance services.'],
['Platform as a Service','A managed application platform handles infrastructure and runtime maintenance. Compare application builders such as WaveMaker with Google App Engine and Microsoft Azure. Review Google Web Toolkit and web publishing frameworks.'],
['Infrastructure as a Service','Choose an EC2 instance for workload requirements, launch it from an Amazon Machine Image and compare pricing options. Distinguish block and object storage. Connect load balancing and automatic scaling to changing demand.']]
data.cc.detail='22IT102003 · B.Tech VI semester'
const oldHome=home,oldSubjects=subjects,oldCloud=cloudPage,oldRender=render
function library(cc){return `<section class="panel resources"><h3>${cc?'Cloud Computing · 22IT102003':'Data Science · 22DS102006'}</h3><p class="sub">${cc?'77-page course material, course handout and five practice quizzes':'94-page course material · Select a module to open its first page.'}</p><div class="actions">${btn('Read PDF','reader('+cc+',1)')}<a class="secondary" download href="${cc?'cloud':'DSModules'}.pdf">Download PDF</a>${cc?'<a class="secondary" href="CC_CHO-SBosubabu.doc" download>Course handout · DOC</a><a class="secondary" download href="CC_QUIZ.docx">Quiz · DOCX</a>'+btn('Practice quiz','quizCC(0)'):''}</div></section>`}
subjects=()=>{let i=0;return oldSubjects().replace('<div class="panel">',library(subject==='cc')+'<div class="panel">').replace(/<div class="lesson"><div>/g,()=>{let j=i++;return '<div class="lesson"><div>'+(subject==='cc'?btn('PDF · p. '+[1,25,32,41,57][j],'reader(true,'+[1,25,32,41,57][j]+')','text-link')+' · ':'')+btn(subject==='cc'?'Practice quiz':'Open PDF · p. '+[1,19,36,58,79][j],subject==='cc'?'quizCC('+j*10+')':'reader(false,'+[1,19,36,58,79][j]+')','text-link')+'<br>'})}
cloudPage=()=>oldCloud().replace('<div class="tabs">',library(true)+'<div class="tabs">')
function reader(cc,p){let url=(cc?'cloud':'DSModules')+'.pdf#page='+p;dialog('<h2>'+(cc?'Cloud Computing':'Data Science')+'</h2><a class="primary" target="_blank" rel="noopener" href="'+url+'">Open in new tab</a><iframe class="reader" title="Course material" src="'+url+'"></iframe>')}
function quizCC(i){let a=read('answers',{});dialog(`<h2>Cloud Computing · Module ${1+Math.floor(i/10)}</h2><div class="tabs">${[1,2,3,4,5].map(n=>btn('M'+n,'quizCC('+(n-1)*10+')','secondary')).join('')}</div><b>Question ${i%10+1} of 10</b><p class="quiztext">${esc(questionsCC[i])}</p><div class="actions">${['A','B','C','D'].map(x=>btn(x,"pickCC("+i+",'"+x+"')",a[i]===x?'primary':'secondary')).join('')}</div><p class="sub">Self-practice · ${Object.keys(a).length}/50 answered on this device</p><div class="actions">${i?btn('Previous','quizCC('+(i-1)+')','secondary'):''}${i<49?btn('Next','quizCC('+(i+1)+')'):btn('Finish','closeDialog()')}</div>`)}
function pickCC(i,x){save('answers',{...read('answers',{}),[i]:x});quizCC(i)}
render=()=>{oldRender();$('.profile small').textContent=profile.branch;$('.avatar').textContent=profile.name.split(/\s+/).map(x=>x[0]).join('').slice(0,2)}
document.addEventListener('click',e=>{if(!e.target.closest('aside,#menu'))$('#sidebar').classList.remove('open')})

const fields=[['name','Full name'],['roll','Roll number'],['degree','Degree'],['branch','Branch'],['university','University'],['batch','Batch'],['semester','Semester'],['section','Section'],['skills','Technical skills'],['bio','About me']]
profile={degree:'B.Tech',batch:'2024–2028',...profile}
profile.semester=profile.semester||'6'
profile.section=profile.section||'Data Science – Section 2'
const teacher=`<aside-faculty><div><b>S. Bosu Babu</b><small>Assistant Professor</small></div></aside-faculty>`
function studentCard(){return `<article class="panel studentCard"><div class="row"><span class="eyebrow">Student profile</span>${btn('Edit profile','editStudent()','secondary')}</div><h2>${esc(profile.name)}</h2><p class="sub">Semester ${esc(profile.semester)} · ${esc(profile.section)}</p><div class="grid">${fields.slice(1).filter(([k])=>profile[k]&&!['semester','section'].includes(k)).map(([k,label])=>`<div><small class="sub">${label}</small><div>${esc(profile[k])}</div></div>`).join('')}</div></article>`}
function people(){return studentCard()+teacher}
function editStudent(){dialog('<h2>Edit student profile</h2><p class="sub">Changes are saved in this browser only.</p><form id="studentForm">'+fields.map(([k,label],i)=>`<label class="field">${label}<input name="${k}" maxlength="${k==='bio'?500:100}" value="${esc(profile[k]||'')}" ${i<2?'required':''}></label>`).join('')+'<button class="primary">Save profile</button></form>');$('#studentForm').onsubmit=e=>{e.preventDefault();profile={...profile,...Object.fromEntries(new FormData(e.target))};save('profile',profile);closeDialog();render();toast('Profile saved in this browser')}}
pages.push(['profiles','◉','Profiles','Profiles'])
$('#profile').onclick=()=>go('profiles')
const prevSubjects=subjects,prevHome=home
subjects=()=>prevSubjects().replace('<div class="tabs">',teacher+'<div class="tabs">')
home=()=>`<div class="desk"><section class="intro"><div class="art" aria-hidden="true"><i>✦</i><i>✧</i><div class="book b1"></div><div class="book b2"></div><div class="book b3"></div><strong>&lt;/&gt;</strong></div><div class="greet"><small>${esc(profile.degree)} · Semester ${esc(profile.semester)}</small><h1>Welcome back,<br><em>${esc(profile.name.replace(/^P\.\s*/i,''))}.</em></h1><button class="primary" onclick="go('skills')">Open coding lab</button></div></section>
<section class="idcard"><div class="row"><span class="avatar">${esc(profile.name.split(' ').map(n=>n[0]).join('').slice(0,3))}</span>${btn('Edit profile','editStudent()','text-link')}</div><h2>${esc(profile.name)}</h2><code>${esc(profile.roll)}</code><p>${esc(profile.branch)}<br>${esc(profile.section)}</p>${teacher}</section></div>
<div class="section-title"><h2>My courses</h2><a href="#subjects" class="text-link">Subject library</a></div><div class="courses">${['ds','cc'].map((k,i)=>{let count=data[k].units.filter((_,j)=>done.includes(k+j)).length;return `<button class="course" onclick="subject='${k}';go('subjects')"><span class="symbol">${i?'☁':'▥'}</span><span><b>${data[k].title}</b><small>${count} of 5 modules complete</small>${progress(count,5)}</span></button>`}).join('')}</div>
<div class="section-title"><h2>Explore</h2></div><div class="shortcuts">${[['projects','◇','Projects'],['hackathons','ϟ','Hackathons'],['skills','⌘','Skill Learn'],['careers','◎','Careers']].map(([id,icon,label])=>`<a href="#${id}"><strong>${icon}</strong>${label}</a>`).join('')}</div>`
let still=matchMedia('(prefers-reduced-motion: reduce)').matches
const cosmicHome=home
home=()=>cosmicHome().replace(/<div class="art".*?<div class="greet">/,'<canvas id="nova" aria-hidden="true"></canvas><div class="greet">')
const cosmicRender=render
render=()=>{cosmicRender();if($('#nova'))star($('#nova'))}
function star(c){
const g=c.getContext('2d'),tau=Math.PI*2
let x=0,y=0,frame,last=0,time=0
const wrap=c.parentElement
wrap.onpointermove=e=>{let b=wrap.getBoundingClientRect();x=(e.clientX-b.left)/b.width-.5;y=(e.clientY-b.top)/b.height-.5}
wrap.onpointerleave=()=>x=y=0
function draw(now){
if(!c.isConnected)return
if(now-last<30&&last&&!still){frame=requestAnimationFrame(draw);return}
time+=Math.min(50,now-last)/1000;last=now
let w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio||1)
if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
g.translate(w/2,h/2+Math.sin(time*1.6)*4)
let size=Math.min(w,h)/310;g.scale(size,size)
let a=.32*Math.sin(time*.94)+x*.9,b=.18*Math.cos(time)+y*.7
function point(i,r,z){let u=r*Math.cos(i),v=r*Math.sin(i),Z=z*Math.cos(a)-u*Math.sin(a),k=470/(470-Z*Math.cos(b)-v*Math.sin(b));return [(u*Math.cos(a)+z*Math.sin(a))*k,(v*Math.cos(b)-Z*Math.sin(b))*k]}
function poly(points,colors){let fill=g.createLinearGradient(...points[0],...points[1]);colors.forEach((v,i)=>fill.addColorStop(i/(colors.length-1),v));g.fillStyle=fill;g.beginPath();points.forEach(p=>g.lineTo(...p));g.closePath();g.fill();g.strokeStyle='#ffe8a6ac';g.lineWidth=.65;g.stroke()}
g.globalCompositeOperation='lighter'
for(let i=0;i<170;i++){let angle=i*2.4,r=(i*73+time*(9+i%11))%235;g.fillStyle=i%3?'#ffb963aa':'#e4efffff';let p=point(angle,r,-45);g.fillRect(...p,1+i%3*.45,1.4)}
for(let i=0;i<5;i++){g.save();g.rotate(i*.57+time*.09);g.scale(1,.46+i*.09);g.shadowBlur=9;g.shadowColor=i%2?'#ff6936':'#5096ff';g.strokeStyle=i%2?'#ffc15bba':'#87caff99';g.lineWidth=1.3;g.beginPath();g.arc(0,0,132+i*6,time+i,time+i+4.7);g.stroke();g.restore()}
g.globalCompositeOperation='source-over'
let edge=(i,z)=>point(i*tau/16-Math.PI/2,i%2?43:i%4?86:122,z)
for(let i=0;i<16;i++)poly([edge(i,-13),edge(i+1,-13),edge(i+1,0),edge(i,0)],['#743009','#ffc85d','#973909'])
for(let i=0;i<16;i++)poly([edge(i,0),point(0,0,44),edge(i+1,0)],i%2?['#ffe393','#bb570e','#ffe899']:['#ffb337','#fffbd0','#f49d22'])
for(let i=0;i<8;i++)poly([point(i*tau/8,19,42),point(0,0,56),point((i+1)*tau/8,19,42)],['#860721','#ff4356','#fff4b4'])
if(!still)frame=requestAnimationFrame(draw)}
let btn=document.createElement('button');btn.className='motion';wrap.append(btn)
function sync(){document.body.classList.toggle('still',still);btn.textContent=still?'Play motion':'Pause motion';cancelAnimationFrame(frame);draw(performance.now())}
btn.onclick=()=>{still=!still;sync()};sync()
}
document.addEventListener('pointermove',e=>{let el=e.target.closest('.card,.course,.shortcuts a,.idcard');if(!el||still||e.pointerType==='touch')return;let b=el.getBoundingClientRect();el.style.transform='perspective(750px) rotateY('+((e.clientX-b.left)/b.width-.5)*10+'deg) rotateX('+(.5-(e.clientY-b.top)/b.height)*10+'deg)';el.onpointerleave=()=>el.style.transform=''})
render()
const indiaTime=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true})
function clockTick(){$('#clock').textContent=indiaTime.format(new Date())+' IST'}
clockTick();setInterval(clockTick,1000)
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const icon=document.createElement('canvas');icon.width=icon.height=32
 const ctx=icon.getContext('2d')
 ctx.beginPath()
 for(let j=0;j<16;j++){let a=j*Math.PI/8,r=j%2?5:j%4?10:14;ctx.lineTo(16+r*Math.cos(a),16+r*Math.sin(a))}
 ctx.closePath();ctx.fillStyle='#ffd057';ctx.strokeStyle='#461423';ctx.lineWidth=1.5;ctx.fill();ctx.stroke();ctx.fillStyle='#ba1339';ctx.beginPath();ctx.arc(16,16,3,0,Math.PI*2);ctx.fill()
 document.documentElement.style.setProperty('--starPointer','url('+icon.toDataURL()+') 16 16, auto')
 let prev=0
 document.addEventListener('pointermove',e=>{
 if(still||e.pointerType!=='mouse'||e.timeStamp-prev<38||!Element.prototype.animate)return
 prev=e.timeStamp
 const spark=document.createElement('span');spark.className='spark';spark.textContent='✦';spark.setAttribute('aria-hidden','true');spark.style.left=e.clientX+'px';spark.style.top=e.clientY+'px';document.body.append(spark)
 spark.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,14px) rotate(95deg) scale(.1)',opacity:0}],{duration:360}).onfinish=()=>spark.remove()
 })
}

const dsLabUrl = 'https://srilasya122006.github.io/ds-lab/'
const renderLibrary = subjects
subjects = () => renderLibrary().replace("subject='ds';render()", "location.assign(dsLabUrl)")
const renderDashboard = home
home = () => renderDashboard().replace("subject='ds';go('subjects')", "location.assign(dsLabUrl)")
if (active === 'home' || active === 'subjects') render()
