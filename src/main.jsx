import React,{useEffect,useMemo,useRef,useState} from 'react';
import{createRoot}from'react-dom/client';
import{ArrowDownRight,ArrowUpRight,Mail,Menu,X,Sun,Moon,Search,Copy,Check,ExternalLink,Code2,Cpu,Gamepad2,Globe,Layers,Terminal,Sparkles,Send,ChevronRight,Command,Zap,Download,Radio,Wrench,Heart,CircleDot,Filter,Clock,MapPin,MessageCircle,FileText,ShieldCheck,Palette,Workflow,ArrowRight,CheckCircle2,Star,MousePointer2,Braces,Boxes,Music,BookOpen,AtSign,Clipboard,Share2,Eye,RotateCcw}from'lucide-react';
import './styles.css';
const projects=[
{id:'unstable',image:'/images/voxel-world.webp',title:'Unstable Recreation',category:'Web',year:'2026',status:'In progress',featured:true,desc:'A polished hub for a Minecraft recreation project, with world galleries, download information, and an admin-friendly workflow.',tags:['React','Vite','Tailwind'],icon:Globe,color:'lime',link:'#contact',details:'Designing a clean home for a large game-world project, with clear navigation and room for galleries, release notes and downloads.'},
{id:'ui-bot',image:'/images/robot-assistant.webp',title:'3x-ui Discord Control Bot',category:'Bots',year:'2026',status:'In development',featured:true,desc:'An API-driven Discord control experience for server status, usage monitoring, uptime, and interactive management menus.',tags:['Node.js','Discord.js','REST API'],icon:Radio,color:'purple',link:'#contact',details:'A bot concept that focuses on useful, API-sourced status information and button-driven workflows rather than cluttered commands.'},
{id:'converter',image:'/images/landscape-world.webp',title:'Schematic World Converter',category:'Tools',year:'2026',status:'In development',featured:true,desc:'A desktop utility concept for converting Minecraft schematic files into playable world folders with version and dimension options.',tags:['Python','Minecraft','Desktop'],icon:Wrench,color:'blue',link:'#contact',details:'A practical file-conversion workflow with clear source/output choices, dimension selection and progress feedback.'},
{id:'bell',image:'/images/desktop-control.webp',title:'WMV Media Unit Bell System',category:'Tools',year:'2026',status:'Prototype',featured:true,desc:'A Windows desktop bell scheduler for school routines, with repeat schedules, audio previews, backups, and quick alarm controls.',tags:['Electron','JavaScript','Audio','Scheduling'],icon:Zap,color:'orange',link:'#contact',details:'Widu Prabha Media Unit Bell System is an Electron desktop app concept for managing school bell schedules. Its planned workflow brings together a digital clock, multiple editable alarm sets, weekday repeats, school or custom audio, sound previews, snooze and stop controls, tray access, always-on-top alarm notifications, and configuration backup with import/export.'},
{id:'rocksmp',image:'/images/minecraft-lab.webp',title:'RockSMP / Server Web',category:'Web',year:'2025–26',status:'Experiments',featured:false,desc:'Minecraft community web experiences, server branding, status pages, and custom visual identities.',tags:['React','CSS','Minecraft'],icon:Gamepad2,color:'green',link:'#contact',details:'A collection of experiments in game-server branding, community experiences and clean information layouts.'},
{id:'utilities',image:'/images/automation-panel.webp',title:'Ultimate Discord Utilities',category:'Bots',year:'2025–26',status:'Experiments',featured:false,desc:'Community automation experiments for announcements, tickets, invite utilities, and configurable webhook workflows.',tags:['Node.js','Discord.js','Automation'],icon:Terminal,color:'pink',link:'#contact',details:'Small tools to make community administration more consistent, configurable and less repetitive.'},
{id:'invention',image:'/images/workstation.webp',title:'School Invention Association',category:'Web',year:'2025–26',status:'Community project',featured:false,desc:'A school club website concept for showcasing inventions, events, members, and creative student work.',tags:['React','Responsive UI','Community'],icon:Sparkles,color:'orange',link:'#contact',details:'A student-focused digital space for sharing project stories and keeping club information easy to discover.'},
{id:'smartlock',image:'/images/creative-tech.webp',title:'RFID Smart Door Lock',category:'Hardware',year:'2025–26',status:'Prototype',featured:false,desc:'An electronics prototype idea combining RFID, keypad input, a display, buzzer feedback, and servo control.',tags:['Arduino','RFID','Embedded'],icon:Cpu,color:'blue',link:'#contact',details:'Exploring an access-control prototype with several input methods and clear feedback for successful or denied access.'},
{id:'web-lab',image:'/images/web-experiments.webp',title:'RockLabs UI Experiments',category:'Design',year:'2026',status:'Ongoing',featured:false,desc:'A growing collection of interface studies, landing pages, brand concepts, and small interaction experiments.',tags:['UI Design','CSS','Motion'],icon:Palette,color:'purple',link:'#contact',details:'A playground for testing layout systems, interactions, typography and visual direction before using them in larger builds.'},
{"id":"watermark","image":"/images/automation-panel.webp","title":"RockLabs Watermark Bot","category":"Bots","year":"2026","status":"In development","featured":true,"desc":"A Node.js image-processing bot focused on consistent watermark placement across both small and large uploads.","tags":["Node.js","Image Processing","Discord.js"],icon:Eye,"color":"lime","link":"#contact","details":"A configurable watermark workflow designed to keep watermark coverage consistent across different image sizes, with attention to small uploads as well as larger images."},
{"id":"trivia","image":"/images/robot-assistant.webp","title":"Unstable Trivia Bot","category":"Bots","year":"2026","status":"In development","featured":true,"desc":"A single-channel Discord trivia experience with character and story-arc rounds, answer detection, and persistent question history.","tags":["Node.js","Discord.js","SQLite"],icon:BookOpen,"color":"purple","link":"#contact","details":"A game flow built around category buttons, controlled channel access, automatic answer handling, leaderboards and SQLite-backed question history."},
{"id":"websub","image":"/images/web-experiments.webp","title":"YouTube WebSub Notifier","category":"Tools","year":"2026","status":"Prototype","featured":true,"desc":"A webhook-first notification service that watches YouTube channel updates and forwards new-video events.","tags":["Python","WebSub","RSS"],icon:Radio,"color":"blue","link":"#contact","details":"A lightweight notification service exploring YouTube WebSub subscriptions, RSS fallback checks and webhook delivery without requiring a Discord bot."},
{"id":"domain-mail","image":"/images/workstation.webp","title":"Custom Domain Email Platform","category":"Web","year":"2026","status":"In development","featured":true,"desc":"A web-based control panel concept for creating and managing email addresses on a custom domain.","tags":["React","Email APIs","Web UI"],icon:AtSign,"color":"green","link":"#contact","details":"Exploring a clean interface for domain-based email management, including inbox workflows and the integrations needed to send and receive messages."},
{"id":"rockchat","image":"/images/desktop-control.webp","title":"RockLabs Chat","category":"Web","year":"2026","status":"Prototype","featured":false,"desc":"A modern messaging web app experiment with account flows, conversations, and a clean workspace-style interface.","tags":["React","Authentication","Messaging UI"],icon:MessageCircle,"color":"pink","link":"#contact","details":"A chat interface experiment focused on clear conversations, account access, and practical messaging features in a responsive web experience."}
];
const filters=['All','Web','Bots','Tools','Hardware','Design'];
const skills=[
{name:'Web experiences',items:'React · Vite · HTML · CSS · JavaScript',level:'Building',icon:Globe},
{name:'Bots & automation',items:'Node.js · Discord.js · REST APIs',level:'Building',icon:Workflow},
{name:'Minecraft projects',items:'Server setup · Plugins · Mods · World tools',level:'Experienced',icon:Gamepad2},
{name:'Electronics',items:'Arduino · RFID · Displays · Prototyping',level:'Exploring',icon:Cpu},
{name:'Creative tooling',items:'Python · Desktop utilities · UI design',level:'Exploring',icon:Wrench}
];
const services=[{icon:Globe,title:'Websites & landing pages',desc:'Responsive pages with a clear visual identity and useful interactions.'},{icon:Radio,title:'Discord bots & automation',desc:'Community tools, API integrations, alerts, and button-based workflows.'},{icon:Gamepad2,title:'Minecraft projects',desc:'Server experiences, project sites, tooling, and visual branding.'},{icon:Palette,title:'UI concepts & prototypes',desc:'Interface ideas turned into polished, testable prototypes.'}];

function ChristmasExperience(){
 const [playing,setPlaying]=useState(false);
 const audioRef=useRef({context:null,timer:null});
 const stopMusic=async()=>{
  const audio=audioRef.current;
  if(audio.timer)clearInterval(audio.timer);
  audio.timer=null;
  const context=audio.context;
  audio.context=null;
  if(context){try{await context.close()}catch{}}
  setPlaying(false);
 };
 const startMusic=async()=>{
  const audio=audioRef.current;
  if(audio.context){await stopMusic();return;}
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  try{
   const ctx=new Audio();
   audio.context=ctx;
   const master=ctx.createGain();
   master.gain.value=.22;
   master.connect(ctx.destination);
   const chords=[
    {notes:[261.63,329.63,392,493.88],bass:130.81,melody:[659.25,783.99,880,783.99,659.25,587.33,523.25,587.33]},
    {notes:[220,261.63,329.63,392],bass:110,melody:[587.33,659.25,783.99,880,783.99,659.25,587.33,523.25]},
    {notes:[174.61,220,261.63,349.23],bass:87.31,melody:[523.25,587.33,659.25,783.99,880,783.99,659.25,587.33]},
    {notes:[196,246.94,293.66,392],bass:98,melody:[587.33,659.25,783.99,659.25,587.33,523.25,493.88,523.25]}
   ];
   let bar=0;
   const tone=(frequency,when,duration,volume,type="sine",attack=.08)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(frequency,when);
    gain.gain.setValueAtTime(.0001,when);
    gain.gain.exponentialRampToValueAtTime(volume,when+attack);
    gain.gain.setTargetAtTime(.0001,when+duration*.68,Math.max(.06,duration*.12));
    osc.connect(gain);gain.connect(master);
    osc.start(when);osc.stop(when+duration+.15);
   };
   const playBar=()=>{
    if(audio.context!==ctx||ctx.state==="closed")return;
    const now=ctx.currentTime+.06, chord=chords[bar%chords.length], beat=.48;
    // A soft, layered chord bed with a gentle piano-like pluck.
    chord.notes.forEach((hz,i)=>{
     const pad=ctx.createOscillator(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
     pad.type="sine";pad.frequency.value=hz;filter.type="lowpass";filter.frequency.value=1250;
     gain.gain.setValueAtTime(.0001,now);
     gain.gain.linearRampToValueAtTime(.025,now+.9);
     gain.gain.setTargetAtTime(.0001,now+3.25,.32);
     pad.connect(filter);filter.connect(gain);gain.connect(master);pad.start(now);pad.stop(now+4.1);
     tone(hz*2,now+i*.035,1.1,.018,"triangle",.012);
    });
    tone(chord.bass,now,3.6,.105,"triangle",.16);
    // Flowing bell melody and a quiet answering high note.
    chord.melody.forEach((hz,i)=>{
     const at=now+i*beat*.5;
     tone(hz,at,.72,i%4===0?.105:.075,"sine",.018);
     if(i===2||i===6)tone(hz*2,at+.08,.48,.025,"triangle",.012);
    });
    // Light sparkling arpeggio underneath the melody.
    [0,2,1,3,2,1,0,2].forEach((note,i)=>{
     const at=now+i*beat*.5+.22;
     tone(chord.notes[note]*2,at,.34,.026,"triangle",.012);
    });
    bar++;
   };
   await ctx.resume();
   if(ctx.state!=="running")throw new Error("Audio playback requires a user gesture");
   playBar();
   audio.timer=setInterval(playBar,3900);
   setPlaying(true);
  }catch(error){
   const failed=audio.context;
   audio.context=null;
   if(audio.timer)clearInterval(audio.timer);
   audio.timer=null;
   try{await failed?.close()}catch{}
   setPlaying(false);
   console.info("Autoplay may be blocked until the visitor interacts with the page.",error);
  }
 };
 useEffect(()=>{
  // Try autoplay immediately. If the browser blocks it, retry on the visitor's first interaction.
  startMusic();
  const resumeOnInteraction=()=>{
   if(!audioRef.current.context)startMusic();
  };
  window.addEventListener("pointerdown",resumeOnInteraction,{once:true});
  window.addEventListener("keydown",resumeOnInteraction,{once:true});
  return()=>{
   window.removeEventListener("pointerdown",resumeOnInteraction);
   window.removeEventListener("keydown",resumeOnInteraction);
   const a=audioRef.current;
   if(a.timer)clearInterval(a.timer);
   if(a.context)a.context.close();
  };
 },[]);
 return <div className="xmas-page">
  <div className="xmas-stars" aria-hidden="true"></div>
  <div className="xmas-snow" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{"--x":((i*37)%100)+"%","--delay":(-((i*7)%24))+"s","--duration":(12+(i%9)*2)+"s","--size":(4+(i%4)*2)+"px"}}/>)}</div>
  <div className="xmas-orbit" aria-hidden="true"><div className="xmas-sleigh">🦌 <span>🦌</span> 🛷</div></div>
  <header className="xmas-topbar"><a className="xmas-brand" href="/home" aria-label="RockLabs home"><span>R.</span> ROCKLABS</a><span className="xmas-edition">HOLIDAY EXPERIENCE · 2026</span></header>
  <main className="xmas-center">
   <div className="xmas-copy"><span className="xmas-eyebrow"><i></i> A SEASON OF WONDER</span><h1>Make it a little<br/><em>more magical.</em></h1><p>From our little corner of the internet to yours — wishing you a peaceful Christmas filled with bright ideas, warm moments, and new beginnings.</p>
    <div className="xmas-buttons"><a className="xmas-enter" href="/home">Enter RockLabs <span>↗</span></a><button className="xmas-audio" type="button" onClick={()=>playing?stopMusic():startMusic()} aria-pressed={playing}><span className={playing?"xmas-eq active":"xmas-eq"}><i></i><i></i><i></i></span>{playing?"Pause festive music":"Play festive music"}</button></div>
    <span className="xmas-hint">{playing?"NOW PLAYING · ORIGINAL ROCKLABS CHRISTMAS AMBIENCE":"MUSIC STARTS AUTOMATICALLY WHEN YOUR BROWSER ALLOWS IT"}</span>
   </div>
   <div className="xmas-tree-scene" aria-label="A glowing Christmas tree">
    <div className="xmas-tree-glow"></div><div className="xmas-tree-star">✦</div>
    <div className="xmas-tree-part part-a"></div><div className="xmas-tree-part part-b"></div><div className="xmas-tree-part part-c"></div><div className="xmas-tree-part part-d"></div>
    <div className="xmas-tree-lights">{Array.from({length:18},(_,i)=><i key={i} style={{"--i":i}}/>)}</div>
    <div className="xmas-tree-trunk"></div><div className="xmas-present present-a"></div><div className="xmas-present present-b"></div><div className="xmas-present present-c"></div>
   </div>
  </main>
  <footer className="xmas-footer"><span>ROCKLABS.US</span><span>BUILT WITH A LITTLE CHRISTMAS MAGIC <b>✦</b></span><span>SCROLL LESS · DREAM MORE</span></footer>
 </div>;
}
function App(){
 const[scrollProgress,setScrollProgress]=useState(0),[dark,setDark]=useState(true),[active,setActive]=useState('All'),[query,setQuery]=useState(''),[mobile,setMobile]=useState(false),[copied,setCopied]=useState(false),[command,setCommand]=useState(false),[toast,setToast]=useState(''),[selected,setSelected]=useState(null),[onlyFeatured,setOnlyFeatured]=useState(false),[menuQuery,setMenuQuery]=useState(''),[christmasPlaying,setChristmasPlaying]=useState(false);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light'},[dark]);
 const christmasAudio=useRef({context:null,timer:null});
 const toggleChristmasMusic=async()=>{
  const audio=christmasAudio.current;
  if(audio.context){
   if(audio.timer)clearInterval(audio.timer);
   audio.timer=null;
   const oldContext=audio.context;
   audio.context=null;
   try{await oldContext.close()}catch{}
   setChristmasPlaying(false);
   return;
  }
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass){notify('This browser does not support web audio');return;}
  try{
   const context=new AudioContextClass();
   audio.context=context;
   const master=context.createGain();
   master.gain.value=.32;
   master.connect(context.destination);
   const melody=[
    [659.25,1],[659.25,1],[659.25,2],
    [659.25,1],[659.25,1],[659.25,2],
    [659.25,1],[783.99,1],[523.25,1.5],[587.33,.5],[659.25,4],
    [698.46,1],[698.46,1],[698.46,1],[698.46,1],
    [698.46,1],[659.25,1],[659.25,1],[659.25,.5],[659.25,.5],
    [587.33,1],[587.33,1],[659.25,1],[587.33,2],[783.99,2]
   ];
   const beat=.36;
   const playPhrase=()=>{
    if(audio.context!==context||context.state==='closed')return;
    const startAt=context.currentTime+.08;
    let cursor=startAt;
    melody.forEach(([frequency,duration])=>{
     const oscillator=context.createOscillator();
     const envelope=context.createGain();
     oscillator.type='triangle';
     oscillator.frequency.setValueAtTime(frequency,cursor);
     envelope.gain.setValueAtTime(.0001,cursor);
     envelope.gain.linearRampToValueAtTime(.72,cursor+.025);
     envelope.gain.setValueAtTime(.72,cursor+duration*beat*.72);
     envelope.gain.linearRampToValueAtTime(.0001,cursor+duration*beat);
     oscillator.connect(envelope);
     envelope.connect(master);
     oscillator.start(cursor);
     oscillator.stop(cursor+duration*beat+.03);
     cursor+=duration*beat;
    });
   };
   const resumePromise=context.resume();
   playPhrase();
   const phraseLength=melody.reduce((total,note)=>total+note[1],0)*beat;
   audio.timer=setInterval(playPhrase,Math.ceil(phraseLength*1000)+120);
   await resumePromise;
   setChristmasPlaying(true);
  }catch(error){
   const failed=audio.context;
   audio.context=null;
   if(audio.timer)clearInterval(audio.timer);
   audio.timer=null;
   try{await failed?.close()}catch{}
   setChristmasPlaying(false);
   notify('Could not start music. Check your browser audio settings.');
   console.error('Christmas music playback failed:',error);
  }
 };
 useEffect(()=>()=>{const audio=christmasAudio.current;if(audio.timer)clearInterval(audio.timer);if(audio.context)audio.context.close()},[]);

 useEffect(()=>{let frame=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setScrollProgress(max>0?window.scrollY/max*100:0)})};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.section-head,.service-card,.project-card,.skill-row,.timeline-item').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[active,query,onlyFeatured]);

 useEffect(()=>{const fn=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setCommand(v=>!v)}if(e.key==='Escape'){setCommand(false);setMobile(false);setSelected(null)}if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();document.querySelector('#project-search')?.focus()}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[]);
 const filtered=useMemo(()=>projects.filter(p=>(active==='All'||p.category===active)&&(!onlyFeatured||p.featured)&&(`${p.title} ${p.desc} ${p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()))),[active,query,onlyFeatured]);
 const notify=msg=>{setToast(msg);setTimeout(()=>setToast(''),2400)};
 const copyEmail=async()=>{try{await navigator.clipboard.writeText('help@rocklabs.us');setCopied(true);notify('Email copied to clipboard');setTimeout(()=>setCopied(false),1800)}catch{window.location.href='mailto:help@rocklabs.us'}};
 const go=id=>{setCommand(false);setMobile(false);document.querySelector(id)?.scrollIntoView({behavior:'smooth'})};
 const share=async()=>{try{if(navigator.share)await navigator.share({title:'RockLabs — Rocky’s Portfolio',url:location.href});else{await navigator.clipboard.writeText(location.href);notify('Portfolio link copied')}}catch{}};
 const exportProjects=()=>{const blob=new Blob([JSON.stringify(projects.map(({icon,...p})=>p),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='rocklabs-projects.json';a.click();URL.revokeObjectURL(a.href);notify('Project data exported')};
 return <div className="app"><div className="scroll-progress" style={{width:`${scrollProgress}%`}} aria-hidden="true"></div><div className="noise"></div>
 <header className="nav-wrap"><nav className="nav container"><a className="brand" href="#home"><span className="brand-mark">R<span>.</span></span><span>rocklabs<span className="brand-domain">.us</span></span></a><div className={`nav-links ${mobile?'open':''}`}><a href="#work" onClick={()=>setMobile(false)}>Work</a><a href="#lab" onClick={()=>setMobile(false)}>Lab</a><a href="#services" onClick={()=>setMobile(false)}>What I do</a><a href="#about" onClick={()=>setMobile(false)}>About</a><a href="#stack" onClick={()=>setMobile(false)}>Toolkit</a><a href="#contact" onClick={()=>setMobile(false)}>Contact</a></div><div className="nav-actions"><button className="icon-btn command-btn" onClick={()=>setCommand(true)} aria-label="Open quick navigation"><Search size={16}/><span>⌘ K</span></button><button className="icon-btn" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun size={17}/>:<Moon size={17}/>}</button><button className="icon-btn share-btn" onClick={share} aria-label="Share portfolio"><Share2 size={16}/></button><a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a><button className="icon-btn mobile-toggle" onClick={()=>setMobile(!mobile)} aria-label="Toggle navigation">{mobile?<X/>:<Menu/>}</button></div></nav></header>
 <main id="main-content">
 <div className="snowfall" aria-hidden="true"><span>❄</span><span>✦</span><span>❅</span><span>❄</span><span>✧</span><span>❅</span><span>❄</span><span>✦</span><span>❅</span><span>❄</span><span>✧</span><span>❅</span><span>❄</span><span>✦</span><span>❅</span><span>❄</span><span>✧</span><span>❅</span><span>❄</span><span>✦</span><span>❅</span><span>❄</span><span>✧</span><span>❅</span></div>
 <section className="christmas-banner container" aria-label="Christmas at RockLabs">
  <div className="christmas-snow" aria-hidden="true">✦　❄　✧　❄　✦</div>
  <div className="christmas-copy">
   <span className="christmas-kicker"><span className="christmas-light"></span> SEASONAL TRANSMISSION / DECEMBER 2026</span>
   <h2>A little <span>Christmas</span> magic.</h2>
   <p>Sending warm holiday wishes from the RockLabs workshop. New ideas are on the way — see you in the next build.</p>
   <div className="christmas-countdown"><span className="countdown-icon">✦</span><span><strong>{Math.max(0,Math.ceil((new Date(2026,11,25)-new Date())/86400000))} DAYS TO GO</strong><small>UNTIL DECEMBER 25 · CHRISTMAS DAY</small></span><span className="countdown-date">25 <small>DEC</small></span></div>

   <div className="christmas-actions"><a href="#work">Explore the projects <ArrowUpRight size={15}/></a><button type="button" className="christmas-music" onClick={toggleChristmasMusic} aria-pressed={christmasPlaying}><span className={christmasPlaying?'music-equalizer playing':'music-equalizer'}><i></i><i></i><i></i></span>{christmasPlaying?'Pause Jingle Bells':'Play Jingle Bells'}</button></div>
  </div>
  <div className="christmas-tree" aria-hidden="true"><span className="tree-star">✦</span><span className="tree-layer tree-one"></span><span className="tree-layer tree-two"></span><span className="tree-layer tree-three"></span><span className="tree-trunk"></span><span className="tree-gift gift-one"></span><span className="tree-gift gift-two"></span></div>
  <span className="christmas-corner mono">ROCKLABS / HOLIDAY EDITION</span>
 </section>
 <section id="home" className="hero container"><div className="hero-copy"><div className="eyebrow"><span className="live-dot"></span> INDEPENDENT CREATOR <span className="eyebrow-line"></span> SRI LANKA</div><h1>Building ideas<br/>into <span className="highlight">real things.</span></h1><p className="hero-sub">I'm <strong>Rocky</strong> — a developer and creative technologist who loves turning ambitious ideas into useful tools, web experiences, and Minecraft projects.</p><div className="hero-actions"><a className="btn btn-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a><a className="btn btn-secondary" href="#contact"><Mail size={16}/>Get in touch <ArrowUpRight size={15}/></a></div><div className="hero-meta"><span><span className="meta-dot"></span> Open to interesting projects</span><span className="mono">EST. 2024 — ALWAYS BUILDING</span></div><div className="hero-mini-stats"><div><strong>{projects.length}<span>+</span></strong><small>PORTFOLIO ENTRIES</small></div><div><strong>04</strong><small>CORE AREAS</small></div><div><strong>∞</strong><small>THINGS TO LEARN</small></div></div></div>
 <div className="hero-visual" onPointerMove={e=>{if(e.pointerType==="mouse"){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--mx",`${(e.clientX-r.left)/r.width*100}%`);e.currentTarget.style.setProperty("--my",`${(e.clientY-r.top)/r.height*100}%`)}}}><img className="hero-art-photo" src="/images/orbit-hero.webp" alt="" aria-hidden="true" fetchPriority="high"/><div className="hero-art-shade" aria-hidden="true"></div><div className="visual-top"><span className="mono">ROCKLABS / STUDIO</span><span className="status-pill"><span className="live-dot"></span> BUILD MODE</span></div><div className="orbital"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div><div className="orbit-core"><span>R<span>.</span></span></div><div className="orbit-tag tag-code"><Code2 size={16}/><span>CODE</span></div><div className="orbit-tag tag-build"><Cpu size={16}/><span>BUILD</span></div><div className="orbit-tag tag-create"><Sparkles size={16}/><span>CREATE</span></div><div className="orbit-star star-a">✳</div><div className="orbit-star star-b">✦</div></div><div className="visual-bottom"><span>CURIOUS BY DEFAULT.</span><span className="mono">LAT 06° / LONG 80°</span></div><div className="visual-corner mono">RL / 001</div></div><div className="hero-scroll"><span className="scroll-line"></span><span className="mono">SCROLL TO EXPLORE</span></div></section>
 <div className="ticker" aria-label="RockLabs focus areas"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><span key={i}>WEB DEVELOPMENT <b>✳</b> AUTOMATION <b>✳</b> MINECRAFT BUILDS <b>✳</b> DIGITAL EXPERIMENTS <b>✳</b> ALWAYS LEARNING <b>✳</b></span>)}</div></div>
 <section id="work" className="section container"><div className="section-head"><div><div className="eyebrow">01 / SELECTED WORK</div><h2>Things I've <span className="muted">been building.</span></h2></div><p>A living collection of projects, prototypes, and experiments. Filter the list or search for something specific.</p></div>
 <div className="work-controls"><div className="filter-tabs">{filters.map(f=><button key={f} className={active===f?'filter active':'filter'} onClick={()=>setActive(f)}>{f}<span>{f==='All'?projects.length:projects.filter(p=>p.category===f).length}</span></button>)}</div><label className="project-search"><Search size={15}/><input id="project-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..."/><kbd>/</kbd></label></div><div className="project-options"><label className="featured-toggle"><input type="checkbox" checked={onlyFeatured} onChange={e=>setOnlyFeatured(e.target.checked)}/><span className="fake-check"><Check size={11}/></span> Featured only</label><button className="text-action" onClick={()=>{setActive('All');setQuery('');setOnlyFeatured(false)}}><RotateCcw size={13}/> Reset filters</button><button className="text-action export-action" onClick={exportProjects}><Download size={13}/> Export project list</button></div>
 <div className="project-grid">{filtered.map((p,i)=>{const Icon=p.icon;return <article className={`project-card ${p.color}`} key={p.id} style={{'--delay':`${i*45}ms`}}><div className="project-card-top"><div className="project-icon"><Icon size={21}/></div><span className="project-year mono">{p.year}</span></div><div className="project-art"><img className="project-thumbnail" src={p.image} alt={`${p.title} illustrated concept art`} loading="lazy" decoding="async"/><div className="project-art-tint" aria-hidden="true"></div><div className="art-grid"></div><div className="art-symbol"><Icon size={25} strokeWidth={1.5}/></div><span className="art-index mono">PROJECT / {String(i+1).padStart(2,'0')}</span><span className="art-status">{p.status}</span><button className="art-open" onClick={()=>setSelected(p)} aria-label={`View ${p.title} details`}><ArrowUpRight size={18}/></button></div><div className="project-info"><div className="project-category">{p.category}{p.featured&&<span className="featured-label"><Star size={10} fill="currentColor"/> FEATURED</span>}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><button className="project-link" onClick={()=>setSelected(p)}>Explore project <ArrowUpRight size={15}/></button></div></article>})}</div>{filtered.length===0&&<div className="empty-state">No projects match that search. Try another keyword.</div>}<div className="section-foot"><span className="mono">SHOWING {String(filtered.length).padStart(2,'0')} / {String(projects.length).padStart(2,'0')} PROJECTS</span><span className="muted small">More experiments are always in progress.</span></div></section>
 <section className="showreel-section" aria-label="RockLabs creative showcase"><div className="container showreel-inner"><div className="showreel-heading"><div><span className="eyebrow">THE CREATIVE LAB / VISUAL STORIES</span><h2>Built in code.<br/><em>Imagined without limits.</em></h2><p>From digital worlds to real-world utilities, I love exploring the space between engineering and imagination.</p><a href="#contact" className="showreel-link">Let's build something <ArrowUpRight size={18}/></a></div><div className="showreel-note"><span className="live-dot"></span> ORIGINAL ROCKLABS CONCEPT ART</div></div><div className="showreel-gallery"><figure className="showreel-tile showreel-main"><img src="/images/orbit-hero.webp" alt="Futuristic lime-green RockLabs emblem glowing over a planet" loading="lazy"/><figcaption><span>01 / THE VISION</span><strong>Beyond the ordinary.</strong></figcaption></figure><figure className="showreel-tile showreel-minor"><img src="/images/workstation.webp" alt="Atmospheric developer desk with screens in a green-lit studio" loading="lazy"/><figcaption><span>02 / THE WORKSPACE</span><strong>Where ideas take shape.</strong></figcaption></figure><figure className="showreel-tile showreel-minor"><img src="/images/voxel-world.webp" alt="Illustration of an elaborate block-based fantasy castle world" loading="lazy"/><figcaption><span>03 / THE PLAYGROUND</span><strong>Make new worlds.</strong></figcaption></figure></div><p className="showreel-credit">Images are original AI-assisted concept illustrations, not screenshots of completed products.</p></div></section>
 <section id="bell-system" className="bell-spotlight-section"><div className="container bell-spotlight"><div className="bell-spotlight-visual"><img src="/images/desktop-control.webp" alt="Concept artwork for the WMV Media Unit Bell System" loading="lazy"/><div className="bell-visual-shade"></div><div className="bell-visual-top mono"><span>WMV / WIDU PRABHA</span><span>DESKTOP SYSTEM / 01</span></div><div className="bell-visual-center"><div className="bell-orbit"><Zap size={48}/></div><strong>WIDU PRABHA</strong><span className="mono">MEDIA UNIT BELL SYSTEM</span></div><div className="bell-visual-bottom mono"><span>ELECTRON DESKTOP APP</span><span>PROTOTYPE · 2026</span></div></div><div className="bell-spotlight-copy"><div className="eyebrow"><span className="live-dot"></span> FEATURED PROJECT / SCHOOL AUTOMATION</div><h2>WMV Media Unit <span className="muted">Bell System.</span></h2><p>A dedicated desktop bell scheduler designed around the day-to-day needs of a school media unit. Manage bell sets, preview sounds, and keep schedules organised from one focused Windows app.</p><div className="bell-feature-grid"><div><Clock size={17}/><span><strong>Flexible schedules</strong><small>Multiple alarm sets and weekday repeats</small></span></div><div><Music size={17}/><span><strong>Audio controls</strong><small>School or custom sounds with preview, snooze and stop</small></span></div><div><Download size={17}/><span><strong>Backups & portability</strong><small>Import, export and restore bell configurations</small></span></div><div><Clipboard size={17}/><span><strong>Operator-friendly</strong><small>Digital clock, tray access and clear alarm popups</small></span></div></div><div className="bell-spotlight-actions"><button className="btn btn-primary" onClick={()=>setSelected(projects.find(p=>p.id==='bell'))}>Explore project <ArrowUpRight size={16}/></button><span className="mono">BUILT WITH ELECTRON + JAVASCRIPT</span></div></div></div></section>
 <section id="lab" className="lab-section"><div className="container"><div className="section-head"><div><div className="eyebrow">THE WORK IN PROGRESS / 2026</div><h2>Currently in the <span className="muted">lab.</span></h2></div><p>Not everything is finished yet. These are the ideas getting active attention, with room to evolve as they are tested and improved.</p></div><div className="lab-grid"><article className="lab-card lab-card-featured"><div className="lab-card-top"><span className="lab-pulse"></span><span className="mono">01 / AUTOMATION</span><span className="lab-status">IN DEVELOPMENT</span></div><div className="lab-card-icon"><Eye size={23}/></div><h3>Smarter image watermarking</h3><p>Improving how watermark coverage scales across different image dimensions, including small uploads.</p><div className="lab-tags"><span>Node.js</span><span>Image processing</span><span>Discord</span></div><a href="#work" onClick={()=>{setActive('Bots');setQuery('watermark');}}>Explore project <ArrowUpRight size={15}/></a></article><article className="lab-card"><div className="lab-card-top"><span className="lab-pulse"></span><span className="mono">02 / COMMUNITY</span><span className="lab-status">IN DEVELOPMENT</span></div><div className="lab-card-icon"><BookOpen size={23}/></div><h3>Unstable Trivia</h3><p>A structured trivia game with persistent question history, category rounds, and automatic answer handling.</p><div className="lab-tags"><span>Discord.js</span><span>SQLite</span><span>Node.js</span></div><a href="#work" onClick={()=>{setActive('Bots');setQuery('trivia');}}>Explore project <ArrowUpRight size={15}/></a></article><article className="lab-card"><div className="lab-card-top"><span className="lab-pulse"></span><span className="mono">03 / WEB PLATFORMS</span><span className="lab-status">PROTOTYPING</span></div><div className="lab-card-icon"><AtSign size={23}/></div><h3>Domain email workspace</h3><p>Exploring a simple web workspace for custom-domain email addresses and inbox management.</p><div className="lab-tags"><span>React</span><span>Email</span><span>Web app</span></div><a href="#work" onClick={()=>{setActive('Web');setQuery('email');}}>Explore project <ArrowUpRight size={15}/></a></article></div><div className="lab-foot"><span className="mono">IDEAS → PROTOTYPES → BETTER BUILDS</span><a href="#work">Browse all projects <ArrowUpRight size={14}/></a></div></div></section>
 <section id="services" className="services-section"><div className="container section"><div className="section-head"><div><div className="eyebrow">02 / WHAT I DO</div><h2>Ideas, meet <span className="muted">execution.</span></h2></div><p>Areas I enjoy exploring and building in. If your idea overlaps with these, let's talk about it.</p></div><div className="services-grid">{services.map((s,i)=>{const Icon=s.icon;return <article className="service-card" key={s.title}><div className="service-number mono">0{i+1}</div><div className="service-icon"><Icon size={22}/></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={`Discuss ${s.title}`}><ArrowUpRight size={17}/></a></article>})}</div></div></section>
 <section id="about" className="about-section"><div className="container about-layout"><div className="about-title"><div className="eyebrow">03 / A LITTLE ABOUT ME</div><h2>Part developer.<br/>Part problem-solver.<br/><span className="highlight">Always curious.</span></h2><div className="about-stamp"><Sparkles size={17}/><span>MAKE IT WORK.<br/>MAKE IT BETTER.</span></div></div><div className="about-content"><p className="about-lead">I enjoy the space where technology meets creativity — where a rough idea becomes something people can actually use.</p><p>From web interfaces and Discord bots to Minecraft server projects and small desktop tools, I like exploring how things work, solving the tricky parts, and polishing the details.</p><p>I'm learning with every build. This portfolio is a living log of that journey — not just finished products, but the curiosity and iteration behind them.</p><div className="principles"><div><span className="principle-number">01</span><div><h4>Build with purpose</h4><p>Useful beats complicated. Every feature should earn its place.</p></div></div><div><span className="principle-number">02</span><div><h4>Keep learning</h4><p>Try things, understand why, improve, and repeat.</p></div></div><div><span className="principle-number">03</span><div><h4>Care about details</h4><p>Good design makes useful tools feel great to use.</p></div></div></div><div className="about-quicklinks"><a href="#stack"><Braces size={15}/> My toolkit <ArrowRight size={13}/></a><a href="#contact"><MessageCircle size={15}/> Start a conversation <ArrowRight size={13}/></a></div></div></div></section>
 <section id="stack" className="section container"><div className="section-head"><div><div className="eyebrow">04 / TOOLKIT</div><h2>My current <span className="muted">toolbox.</span></h2></div><p>The tools I reach for while building. My stack changes as I learn and projects evolve.</p></div><div className="stack-layout"><div className="stack-list">{skills.map((s,i)=>{const Icon=s.icon;return <div className="skill-row" key={s.name}><span className="skill-index mono">0{i+1}</span><div className="skill-icon"><Icon size={17}/></div><div className="skill-main"><h3>{s.name}</h3><p>{s.items}</p></div><span className="skill-level"><span></span>{s.level}</span><ChevronRight className="skill-arrow" size={17}/></div>})}</div><div className="stack-side"><div className="stack-side-top"><span className="mono">THE WORKFLOW</span><Layers size={19}/></div><div className="workflow"><div className="workflow-step"><span>01</span><div><strong>Explore</strong><small>Understand the problem</small></div></div><div className="workflow-connector"></div><div className="workflow-step"><span>02</span><div><strong>Prototype</strong><small>Make an idea tangible</small></div></div><div className="workflow-connector"></div><div className="workflow-step"><span>03</span><div><strong>Refine</strong><small>Test, improve, repeat</small></div></div><div className="workflow-connector"></div><div className="workflow-step"><span>04</span><div><strong>Ship</strong><small>Share and learn from it</small></div></div></div><div className="stack-note"><CircleDot size={15}/><span>Currently focused on shipping better projects and learning by building.</span></div></div></div></section>
 <section className="timeline-section"><div className="container timeline-layout"><div><div className="eyebrow">05 / THE JOURNEY</div><h2>Learning by <span className="muted">doing.</span></h2><p className="timeline-intro">Every project teaches something new. Here's the kind of progress this portfolio represents.</p></div><div className="timeline"><div className="timeline-item"><span className="timeline-point"></span><span className="mono">FOUNDATIONS</span><h3>Curiosity turned into code</h3><p>Exploring how websites, game servers, and small tools fit together.</p></div><div className="timeline-item"><span className="timeline-point"></span><span className="mono">BUILDING</span><h3>Making useful things</h3><p>Prototyping web experiences, Discord automation, and Minecraft utilities.</p></div><div className="timeline-item"><span className="timeline-point"></span><span className="mono">WHAT'S NEXT</span><h3>More polished releases</h3><p>Improving reliability, finishing projects, and sharing the results.</p></div></div></div></section>
 <section className="quote-band"><div className="container quote-inner"><span className="quote-mark">“</span><blockquote>The best way to learn is to <em>build something real.</em></blockquote><span className="mono quote-caption">A REMINDER TO KEEP SHIPPING — ROCKY</span></div></section>
 <section id="contact" className="contact-section container"><div className="contact-panel"><div className="contact-glow"></div><div className="eyebrow">06 / YOUR TURN</div><h2>Have an idea?<br/><span className="highlight">Let's make it real.</span></h2><p>Have a project, collaboration, or interesting challenge in mind? Send a message and let's figure out the next step.</p><div className="contact-actions"><a className="btn btn-primary" href="mailto:help@rocklabs.us?subject=Let's%20build%20something"><Mail size={16}/> Email me <ArrowUpRight size={16}/></a><button className="btn btn-secondary" onClick={copyEmail}><Copy size={15}/>{copied?'Copied email':'Copy email address'}</button><button className="btn btn-secondary" onClick={share}><Share2 size={15}/> Share portfolio</button></div><div className="contact-bottom"><span><span className="live-dot"></span> GOOD IDEAS WELCOME</span><span className="mono">ROCKLABS.US</span></div></div><div className="contact-aside"><div className="aside-card"><div className="aside-icon"><Terminal size={19}/></div><span className="mono">CURRENT MODE</span><h3>Curiosity → Code</h3><p>Small steps. Real progress. Better builds.</p><div className="aside-divider"></div><div className="contact-detail"><MapPin size={14}/><span>Sri Lanka <small>UTC +5:30</small></span></div><div className="contact-detail"><Clock size={14}/><span>Open to collaborations <small>Project-based conversations</small></span></div></div><div className="social-card"><span className="mono">FIND ME ONLINE</span><a href="mailto:help@rocklabs.us"><Mail size={17}/> Email <ArrowUpRight size={14}/></a><p>Have a project in mind? Email is the best way to start a conversation.</p></div></div></section>
 </main><footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">R<span>.</span></span><span>rocklabs<span className="brand-domain">.us</span></span></a><span className="footer-copy">Designed with curiosity. Built by Rocky.</span><div className="footer-right"><button className="footer-share" onClick={share}><Share2 size={13}/> SHARE</button><span className="mono">© 2026 ROCKLABS</span><button onClick={()=>go('#home')} className="back-top">BACK TO TOP ↑</button></div></footer>
 {command&&<div className="modal-backdrop" onClick={()=>setCommand(false)}><div className="command-modal" onClick={e=>e.stopPropagation()}><div className="command-search"><Search size={18}/><input autoFocus value={menuQuery} placeholder="Where would you like to go?" onChange={e=>setMenuQuery(e.target.value)}/><kbd>ESC</kbd></div><div className="command-label">QUICK NAVIGATION</div>{[['#home','Home','Go to the top'],['#work','Projects','Explore selected work'],['#lab','Currently building','See active experiments'],['#services','What I do','Ways I can help'],['#about','About','A little about Rocky'],['#stack','Toolkit','Technologies and workflow'],['#contact','Contact','Start a conversation']].filter(item=>item.join(' ').toLowerCase().includes(menuQuery.toLowerCase())).map(([id,label,desc])=><button className="command-item" key={id} onClick={()=>go(id)}><span className="command-item-icon"><Command size={15}/></span><span><strong>{label}</strong><small>{desc}</small></span><ChevronRight size={16}/></button>)}<div className="command-footer">TIP: PRESS <kbd>CTRL</kbd> + <kbd>K</kbd> ANYTIME · <kbd>/</kbd> SEARCH PROJECTS</div></div></div>}
 {selected&&<div className="modal-backdrop detail-backdrop" onClick={()=>setSelected(null)}><div className={`detail-modal ${selected.color}`} onClick={e=>e.stopPropagation()}><button className="detail-close icon-btn" onClick={()=>setSelected(null)} aria-label="Close details"><X size={17}/></button><div className="detail-art detail-image-art"><img src={selected.image} alt={`${selected.title} concept artwork`} loading="lazy"/><span className="mono">ROCKLABS / PROJECT FILE · CONCEPT ART</span></div><div className="detail-content"><div className="project-category">{selected.category} · {selected.year}</div><h2>{selected.title}</h2><span className="detail-status"><span className="live-dot"></span>{selected.status}</span><p>{selected.details}</p><div className="tag-row">{selected.tags.map(t=><span key={t}>{t}</span>)}</div><div className="detail-disclaimer"><CircleDot size={14}/> Portfolio project summary. Contact me for details or collaboration.</div><a className="btn btn-primary" href="mailto:help@rocklabs.us?subject=Project%20enquiry">Ask about this project <ArrowUpRight size={15}/></a></div></div></div>}
 {toast&&<div className="toast"><Check size={16}/>{toast}</div>}</div>
}
const currentPath=window.location.pathname.replace(/\/+$/,'')||'/';
const isChristmasPage=currentPath==='/'||currentPath==='/christmas';
createRoot(document.getElementById('root')).render(isChristmasPage?<ChristmasExperience/>:<App/>);