{\rtf1\ansi\ansicpg1252\cocoartf2869
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let selected = \{\};\
let noCount = 0;\
\
function show(id)\{\
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));\
  document.getElementById(id).classList.add("active");\
\}\
\
function start()\{\
  show("letter");\
  sakura();\
\}\
\
function openLetter()\{\
  document.getElementById("letterText").classList.remove("hidden");\
\}\
\
function goQuestion()\{\
  show("question");\
\}\
\
function no()\{\
  const btn = document.getElementById("noBtn");\
  const msgs = ["Are you sure?","Really?","\uc0\u55358 \u56698  please?","I'll buy snacks","Don't break my heart"];\
\
  btn.innerText = msgs[noCount % msgs.length];\
  btn.style.transform = `scale($\{1 - noCount*0.1\})`;\
  noCount++;\
\}\
\
function yes()\{\
  confetti();\
  show("yes");\
\}\
\
function plan()\{\
  show("reveal");\
  setTimeout(()=>show("planner"),2000);\
\}\
\
/* OPTIONS */\
function create(id,arr,key)\{\
  const c=document.getElementById(id);\
  c.innerHTML="";\
  arr.forEach(x=>\{\
    let d=document.createElement("div");\
    d.className="option";\
    d.innerText=x;\
    d.onclick=()=>selected[key]=x;\
    c.appendChild(d);\
  \});\
\}\
\
function send()\{\
  let msg = `Hi \uc0\u10084 \u65039  I said YES!\\nDate: $\{selected.date\}`;\
  window.open("https://wa.me/?text="+encodeURIComponent(msg));\
  show("final");\
\}\
\
/* INIT OPTIONS */\
function plan()\{\
  show("reveal");\
\
  setTimeout(()=>\{\
    show("planner");\
\
    create("dates",["July 1","July 2","July 3","July 4"],"date");\
    create("places",["Movies","Park","Cafe"],"place");\
    create("food",["Korean BBQ","Pizza","Sushi"],"food");\
    create("time",["Morning","Afternoon","Evening"],"time");\
\
  \},2000);\
\}\
\
/* SIMPLE SAKURA */\
function sakura()\{\
  const c=document.getElementById("sakura");\
  const ctx=c.getContext("2d");\
  c.width=innerWidth;\
  c.height=innerHeight;\
\
  let p=[];\
  for(let i=0;i<50;i++)\{\
    p.push(\{x:Math.random()*c.width,y:Math.random()*c.height\});\
  \}\
\
  function draw()\{\
    ctx.clearRect(0,0,c.width,c.height);\
    ctx.fillStyle="pink";\
    p.forEach(o=>\{\
      ctx.beginPath();\
      ctx.arc(o.x,o.y,3,0,Math.PI*2);\
      ctx.fill();\
      o.y+=1;\
      if(o.y>c.height)o.y=0;\
    \});\
    requestAnimationFrame(draw);\
  \}\
  draw();\
\}\
\
function toggleMusic()\{\
  const m=document.getElementById("music");\
  m.paused ? m.play() : m.pause();\
\}}