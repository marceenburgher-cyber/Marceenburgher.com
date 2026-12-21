/* Curry games kit: sounds, voice, confetti, win screen */
(function(){
  var AC=null, muted=localStorage.getItem('curryMuted')==='1';
  function ctx(){ if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){} } if(AC&&AC.state==='suspended')AC.resume(); return AC; }
  document.addEventListener('pointerdown',ctx,{once:true});
  function tone(freq,dur,type,vol,when,slideTo){ var a=ctx(); if(!a||muted)return; var t=a.currentTime+(when||0);
    var o=a.createOscillator(),g=a.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(freq,t);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||0.25,t+0.015); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t+dur+0.05); }
  var sfx={
    pop:function(){tone(520,0.12,'sine',0.3,0,900);},
    tap:function(n){tone(392*Math.pow(1.06,n||0),0.15,'triangle',0.25);},
    ding:function(){tone(880,0.25,'sine',0.25);tone(1320,0.35,'sine',0.18,0.08);},
    oops:function(){tone(300,0.18,'sine',0.18,0,200);},
    step:function(){tone(620,0.05,'triangle',0.12);},
    win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,0.3,'triangle',0.25,i*0.12);});tone(1047,0.6,'sine',0.2,0.5);},
    bark:function(){ var a=ctx(); if(!a||muted)return; [0,0.22].forEach(function(d){ var t=a.currentTime+d;
      var o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter(); o.type='sawtooth';
      o.frequency.setValueAtTime(420,t); o.frequency.exponentialRampToValueAtTime(220,t+0.13);
      f.type='bandpass'; f.frequency.value=900; f.Q.value=1.2;
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.5,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
      o.connect(f); f.connect(g); g.connect(a.destination); o.start(t); o.stop(t+0.2); }); }
  };
  function say(text){ if(muted||!('speechSynthesis' in window))return; try{ speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(text); u.rate=0.95; u.pitch=1.2; speechSynthesis.speak(u);}catch(e){} }
  /* confetti: snowflakes, paws and dots */
  var cv,cx,parts=[],running=false;
  function confetti(n){ if(!cv){cv=document.createElement('canvas');cv.id='confetti';document.body.appendChild(cv);cx=cv.getContext('2d');}
    cv.width=innerWidth*devicePixelRatio; cv.height=innerHeight*devicePixelRatio; cx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    var cols=['#FFC93C','#F28C28','#214171','#5AA9E6','#ffffff'];
    for(var i=0;i<(n||120);i++)parts.push({x:innerWidth/2+(Math.random()-.5)*120,y:innerHeight*0.45,vx:(Math.random()-.5)*12,vy:-Math.random()*14-4,r:Math.random()*6+5,c:cols[i%cols.length],s:Math.random()*6.28,k:i%3,life:0});
    if(!running){running=true;requestAnimationFrame(step);} }
  function flake(x,y,r,c){cx.strokeStyle=c;cx.lineWidth=2;for(var i=0;i<3;i++){var a=i*Math.PI/3;cx.beginPath();cx.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r);cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);cx.stroke();}}
  function paw(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y+r*.3,r*.55,r*.45,0,0,7);cx.fill();[[-.55,-.25],[-.2,-.6],[.2,-.6],[.55,-.25]].forEach(function(p){cx.beginPath();cx.arc(x+p[0]*r,y+p[1]*r,r*.2,0,7);cx.fill();});}
  function step(){ cx.clearRect(0,0,innerWidth,innerHeight);
    parts=parts.filter(function(p){p.life++;p.vy+=0.35;p.vx*=0.99;p.x+=p.vx;p.y+=p.vy;p.s+=0.1;return p.y<innerHeight+30&&p.life<260;});
    parts.forEach(function(p){ var c=p.c==='#ffffff'?'#9DC3EA':p.c; if(p.k===0)flake(p.x,p.y,p.r,c); else if(p.k===1)paw(p.x,p.y,p.r,c); else {cx.fillStyle=c;cx.save();cx.translate(p.x,p.y);cx.rotate(p.s);cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);cx.restore();} });
    if(parts.length)requestAnimationFrame(step); else {running=false;cx.clearRect(0,0,innerWidth,innerHeight);} }
  /* win screen */
  var winEl;
  function win(o){ o=o||{}; if(!winEl){winEl=document.createElement('div');winEl.className='win';winEl.setAttribute('role','dialog');winEl.setAttribute('aria-modal','true');document.body.appendChild(winEl);}
    winEl.innerHTML='<div class="box"><img src="'+(o.img||'../assets/curry.jpg')+'" alt="Curry, happy"><h2>'+(o.title||'Woof! You did it!')+'</h2><p>'+(o.text||'Curry is so proud of you.')+'</p><div class="row"><button class="btn" id="winAgain">'+(o.again||'Play again')+'</button><a class="btn ghost" href="../">More games</a></div></div>';
    requestAnimationFrame(function(){winEl.classList.add('show');});
    sfx.win(); setTimeout(sfx.bark,650); confetti(150); setTimeout(function(){confetti(80);},500);
    if(o.say)setTimeout(function(){say(o.say);},900);
    document.getElementById('winAgain').onclick=function(){winEl.classList.remove('show'); if(o.onAgain)o.onAgain();};
    document.getElementById('winAgain').focus(); }
  /* mute button in the top bar */
  function setupBar(){ var b=document.getElementById('mute'); if(!b)return; function r(){b.textContent=muted?'🔇':'🔊';b.setAttribute('aria-label',muted?'Turn sound on':'Turn sound off');} r();
    b.onclick=function(){muted=!muted;localStorage.setItem('curryMuted',muted?'1':'0');if(muted&&'speechSynthesis' in window)speechSynthesis.cancel();r();if(!muted)sfx.pop();}; }
  document.addEventListener('DOMContentLoaded',setupBar);
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function bump(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
  window.Curry={sfx:sfx,say:say,confetti:confetti,win:win,shuffle:shuffle,bump:bump};
})();
