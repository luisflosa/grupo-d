/* Guardia D, audio original sintetizado. Sin muestras ni dependencias. */
"use strict";
(() => {
  const tracks = new WeakMap(), effects = new WeakMap(), clips = new WeakMap();
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const chordSets = [
    [[50,53,57,64],[46,50,57,60],[48,52,55,62],[45,48,52,60]],
    [[52,55,59,66],[48,52,55,62],[50,54,57,64],[47,50,54,62]],
    [[45,48,52,59],[41,45,48,55],[43,47,50,57],[40,43,47,55]],
    [[47,50,54,61],[43,47,50,57],[45,49,52,59],[42,45,49,57]],
    [[48,51,55,62],[44,48,51,58],[46,50,53,60],[43,46,50,58]]
  ];
  const ramp = (node, v, at, time) => node.gain.setTargetAtTime(v, at, time);
  const channel = (ac, destination) => {
    const gain = ac.createGain();
    gain.gain.value = 0;
    gain.connect(destination);
    return gain;
  };
  function voice(ac, bus, start, opts) {
    const {f, end=f, duration=.2, gain=.06, shape="sine", attack=.013, detune=0} = opts;
    const o = ac.createOscillator(), amp = ac.createGain(), stop=start+duration;
    o.type = shape;
    o.detune.value = detune;
    o.frequency.setValueAtTime(Math.max(24,f), start);
    if(end !== f) o.frequency.exponentialRampToValueAtTime(Math.max(24,end), stop);
    amp.gain.setValueAtTime(.0001, start);
    amp.gain.linearRampToValueAtTime(Math.max(.0002,gain), start+Math.min(duration*.4,attack));
    amp.gain.exponentialRampToValueAtTime(.0001, stop);
    o.connect(amp); amp.connect(bus);
    o.onended = () => { o.disconnect(); amp.disconnect(); };
    o.start(start); o.stop(stop+.017);
  }
  function noise(ac,bus,at,gain,duration,f,lowpass=false) {
    let clip=clips.get(ac);
    if(!clip){
      clip=ac.createBuffer(1, Math.ceil(ac.sampleRate*.72), ac.sampleRate);
      const data=clip.getChannelData(0);
      let seed=385119;
      for(let j=0;j<data.length;j++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        data[j]=(seed/4294967296)*2-1;
      }
      clips.set(ac,clip);
    }
    const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),env=ac.createGain();
    source.buffer=clip;
    filter.type=lowpass?"lowpass":"bandpass";
    filter.frequency.setValueAtTime(f,at);
    filter.Q.value=lowpass?.6:1.2;
    env.gain.setValueAtTime(.0001,at);
    env.gain.linearRampToValueAtTime(gain,at+Math.min(.038,duration*.28));
    env.gain.exponentialRampToValueAtTime(.0001,at+duration);
    source.connect(filter); filter.connect(env); env.connect(bus);
    source.onended=()=>{source.disconnect();filter.disconnect();env.disconnect();};
    source.start(at,Math.random()*.035);source.stop(at+duration+.01);
  }
  const note=(ac,b,at,n,duration,gain,shape="sine",attack=.012,detune=0) =>
    voice(ac,b,at,{f:hz(n),duration,gain,shape,attack,detune});
  function newTrack(ac,bus) {
    const mix=channel(ac,bus);
    const t={bus,mix,bed:channel(ac,mix),rhythm:channel(ac,mix),shade:channel(ac,mix),
      featured:channel(ac,mix),warning:channel(ac,mix),introKey:null,start:ac.currentTime+.04,step:0,key:""};
    tracks.set(ac,t);
    return t;
  }
  const grid=.231;
  function schedule(ac,t,at,tick,scene,style) {
    // A single transport clock drives all parts, at actual time, never game time.
    const beat=tick%16, bar=Math.floor(tick/16), palette=chordSets[style];
    const [r,third,fifth,extension]=palette[bar%4];
    if(beat===0){
      for(const [i,n] of [r-12,third,fifth,extension].entries()){
        note(ac,t.bed,at+i*.07,n,3.26-i*.13,[.138,.043,.034,.026][i],
          i===0?"triangle":"sine",i===0?.15:.36);
      }
    }
    const lightly=[0,6,10,13];
    if(lightly.includes(beat)){
      const n=[fifth+12,extension+12,third+12,r+24][(lightly.indexOf(beat)+bar)%4];
      note(ac,t.bed,at,n,beat===0?1.04:.61,.071,"sine",.024);
      if(beat!==0)note(ac,t.bed,at+.138,n,.45,.018,"sine",.04);
    }
    if((beat&3)===0){
      voice(ac,t.rhythm,at,{f:88,end:43,duration:.215,gain:.138,shape:"sine",attack:.012});
    }
    if(beat===4||beat===12)noise(ac,t.rhythm,at,.053,.13,1820);
    if([2,5,8,11,14].includes(beat))noise(ac,t.rhythm,at,.022,.071,4100);
    if([0,3,6,8,13].includes(beat))note(ac,t.rhythm,at,(beat===6?fifth:r)-12,.34,.104,"triangle",.017);
    if([2,7,9,14].includes(beat)){
      const n=[fifth,extension,third+12,r+12][(Math.floor(beat/4)+bar+style)%4];
      note(ac,t.rhythm,at,n,.42,.038,"triangle");
    }
    if(scene.warning){
      // A half-step/tritone motif stays in its own bus over the running score.
      const motif=[41,42,48,47,42,36,37,47];
      if(tick%2===0)note(ac,t.warning,at,motif[Math.floor(tick/2)%motif.length],.74,.104,"triangle",.095,-9);
      if(tick%4===1)note(ac,t.warning,at,65+(tick%8===1?0:1),.89,.045,"sine",.26,7);
    }
    if(scene.ghost&&[0,7,12].includes(beat)){
      const n=r+(beat===7?6:0)+12;
      note(ac,t.shade,at,n,1.34,.068,"sine",.22,-11);
      note(ac,t.shade,at+.06,n+1,1.31,.036,"sine",.3,10);
    }
    if((scene.mariana&&[0,3,6,9,11,14].includes(beat))||(scene.offer&&[2,10].includes(beat))){
      const riff=[r+24,third+12,fifth+12,extension+12,r+24,fifth+12];
      const n=scene.mariana?riff[[0,3,6,9,11,14].indexOf(beat)]:fifth+12+(beat===10?5:0);
      note(ac,t.featured,at,n,.33,.071,"triangle",.01);
      note(ac,t.featured,at+.08,n+12,.41,.018,"sine",.035);
    }
  }
  window.guardiaMusic=function guardiaMusic(ac,bus,game,visible,paused){
    if(!ac||!bus||ac.state!=="running")return;
    let t=tracks.get(ac);
    if(!t||t.bus!==bus){
      if(t) t.mix.disconnect();
      t=newTrack(ac,bus);
    }
    const now=ac.currentTime,phase=game?.phase,live=!!visible&&!!game;
    const wave=phase==="wave";
    const ghost=live&&wave&&!!game.haunt;
    const warning=live&&wave&&Number(game.hauntPrelude)>0;
    const introKey=warning&&!paused?game:null;
    if(introKey!==t.introKey){
      t.introKey=introKey;
      if(introKey&&game.hauntPrelude>2.4){
        // Immediate musical downbeat, then the motifs at the next score tick.
        note(ac,t.warning,now+.01,35,1.52,.129,"triangle",.16,-8);
        note(ac,t.warning,now+.085,41,1.61,.068,"sine",.32,9);
        note(ac,t.warning,now+.21,42,1.55,.055,"sine",.38,-7);
      }
    }
    const event=game?.mariana;
    const mariana=live&&!!(game.marianaActive||event===true||event?.active===true||
      event?.phase==="active"||event?.state==="active"||event?.status==="active"||
      Number(event?.activeFor)>0||Number(event?.activeLeft)>0||Number(event?.remaining)>0);
    const offer=live&&!mariana&&Number(game.marOffer)>0;
    const style=((Number(game?.level)||0)%5+5)%5;
    const key=[live,phase,!!paused,!!game?.boss,ghost,warning,mariana,offer].join("/");
    if(key!==t.key){
      t.key=key;
      ramp(t.mix,live?(paused?.53:1):0,now,.29);
      ramp(t.bed,warning?.35:ghost?.37:mariana?.59:wave?.68:.94,now,.32);
      ramp(t.rhythm,paused?.15:warning?.14:ghost?.21:mariana?.69:wave?(game.boss?.96:.63):.24,now,.28);
      ramp(t.shade,ghost?(paused?.24:.95):0,now,.26);
      ramp(t.warning,warning&&!paused?1:0,now,warning&&!paused?.13:.19);
      ramp(t.featured,mariana?(paused?.4:.89):offer?.28:0,now,.48);
    }
    // When RAF sleeps for a hidden tab, leap to the current beat without replaying the backlog.
    t.step=Math.max(t.step,Math.ceil((now+.012-t.start)/grid),0);
    if(!live)return;
    while(t.start+t.step*grid<now+.125){
      const index=t.step++;
      schedule(ac,t,t.start+index*grid,index,{ghost,warning:warning&&!paused,mariana,offer},style);
    }
  };
  function interval(state,key,at,seconds){
    if(at-(state[key]??-Infinity)<seconds)return false;
    state[key]=at;
    return true;
  }
  // Original "aaah": one voiced source through vocal formants, with a breath layer.
  function scream(ac,bus,at,secret){
    const l=.71, env=ac.createGain(), v=ac.createOscillator();
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(secret?.33:.28,at+.035);
    env.gain.linearRampToValueAtTime(.19,at+.20);
    env.gain.exponentialRampToValueAtTime(.0001,at+l);
    env.connect(bus);
    v.type='sawtooth';
    for(const [t,p] of [[0,366],[.077,771],[.17,639],[.29,679],[.43,549],[.59,409],[l,297]]){
      if(!t)v.frequency.setValueAtTime(p,at);else v.frequency.exponentialRampToValueAtTime(p,at+t);
    }
    const wobble=ac.createOscillator(), depth=ac.createGain();
    wobble.type='sine';wobble.frequency.value=22;depth.gain.value=19;
    wobble.connect(depth);depth.connect(v.frequency);wobble.start(at);wobble.stop(at+l+.02);
    const nodes=[];
    for(const [from,to,q,vol] of [[960,753,3.3,.84],[1590,1370,4.2,.49],[2775,2320,5.1,.24]]){
      const band=ac.createBiquadFilter(), weight=ac.createGain();
      band.type='bandpass';band.Q.value=q;
      band.frequency.setValueAtTime(from,at);band.frequency.exponentialRampToValueAtTime(to,at+l);
      weight.gain.value=vol;v.connect(band);band.connect(weight);weight.connect(env);nodes.push(band,weight);
    }
    v.onended=()=>{v.disconnect();wobble.disconnect();depth.disconnect();for(const n of nodes)n.disconnect();env.disconnect()};
    v.start(at);v.stop(at+l+.025);
    noise(ac,bus,at+.008,.064,.44,1550);
    noise(ac,bus,at+.012,.038,.23,3230);
  }
  window.guardiaSfx=function guardiaSfx(ac,bus,key,id=0,level=1){
    if(!ac||!bus||ac.state!=="running")return false;
    let last=effects.get(ac);
    if(!last){last=Object.create(null);effects.set(ac,last);}
    const now=ac.currentTime+.006;
    const hit=(f, end, d, g, shape="sine",delta=0,attack=.013)=>
      voice(ac,bus,now+delta,{f,end,duration:d,gain:g,shape,attack});
    const air=(d,g,f,offset=0,low=false)=>noise(ac,bus,now+offset,g,d,f,low);
    const melody=(notes,d=.21,g=.064,spacing=.078)=>notes.forEach((n,j)=>
      note(ac,bus,now+j*spacing,n,d,g*(1-j*.047),j%3===2?"triangle":"sine"));
    switch(key){
      case "shot":{
        if(!interval(last,"shots",now,.084))return true;
        const i=Math.abs(id|0)%7;
        const f=[410,678,587,659,392,330,784][i];
        const ratio=[.69,1.33,1.17,.81,.56,.81,1.55][i];
        hit(f,f*ratio,.09+Math.min(10,Math.max(0,level|0))*.004,.036,i%2?"sine":"triangle");
        if(level>=5)hit(f*1.45,f*.98,.113,.018,"sine",.041);
        return true;
      }
      case "haunt":
        if(interval(last,key,now,.55)){
          scream(ac,bus,now,Boolean(id));
          air(.49,.093,465,0,true);
          hit(136,68,1.06,.117,"sine",0,.13);
          hit(207,109,.92,.048,"triangle",.22,.23);
          if(id)hit(325,94,.95,.036,"sine",.36,.11);
        }
        return true;
      case "mariana-offer":
        if(interval(last,key,now,.45))melody([71,74,78,83],.27,.097,.094);
        return true;
      case "mariana-tornado":
        if(interval(last,key,now,.63)){
          air(.59,.139,820);
          hit(185,97,.52,.082,"triangle",0,.07);
          hit(316,562,.35,.037,"sine",.09,.055);
        }
        return true;
      case "mariana-immune":
        if(interval(last,key,now,.22))melody([69,76,81],.22,.070,.05);
        return true;
      case "mariana-sheets":
        if(interval(last,key,now,.38)){
          air(.37,.106,1650);
          hit(288,467,.18,.051,"triangle",.05);
          hit(246,122,.19,.038,"sine",.17);
        }
        return true;
      case "mariana-storm":
        if(interval(last,key,now,.65)){
          air(.62,.124,630,0,true);
          hit(118,44,.62,.102,"sine",0,.03);
          hit(185,77,.34,.07,"triangle",.073);
        }
        return true;
      case "mariana-supernatural":
        if(interval(last,key,now,.66)){
          hit(349,174,.62,.07,"sine",0,.12);
          hit(382,223,.60,.048,"triangle",.05,.13);
          air(.35,.068,1090,.09);
        }
        return true;
      case "mariana-exit":
        if(interval(last,key,now,.45))melody([83,78,74,66],.33,.076,.089);
        return true;
      case "guardia-intern":
        if(interval(last,key,now,1)){
          // Pequeño aviso de buscapersonas, seguido de una inflexión interrogativa.
          melody([77,77,83],.13,.071,.15);
          hit(374,571,.25,.067,"triangle",.36);
          air(.12,.044,1600,.34);
        }
        return true;
      case "guardia-return":
        if(interval(last,key,now,.46))melody([67,72,76],.16,.058,.068);
        return true;
      case "wave-win":
        if(interval(last,key,now,.5))melody([65,70,74,77],.22,.067,.073);
        return true;
      case "boss-win":
        if(interval(last,key,now,.7)){
          melody([57,64,69,72,76,81],.41,.093,.10);
          hit(110,55,.54,.077,"sine",.25);
        }
        return true;
      default:return false;
    }
  };
})();
