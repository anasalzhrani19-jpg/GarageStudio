import {OBJECTS,QUESTIONS,TIMING,initialState,transition} from './game.js';
const $=id=>document.getElementById(id);
let state=initialState();
let timer=null,pending=null,due=0,remaining=0,paused=false,previousPhase='',imageReady=false;
const atlas=new Image();atlas.src='assets/objects.png';atlas.onload=()=>{imageReady=true;$('open-box').disabled=false;};atlas.onerror=()=>{ $('instruction').textContent='The objects could not load. Reload the page to try again.';$('open-box').disabled=true;};if(atlas.complete&&atlas.naturalWidth)imageReady=true;
function announce(text){$('live-status').textContent=text;}
function cancelTimer(){if(timer)clearTimeout(timer);timer=null;pending=null;}
function schedule(action,delay){cancelTimer();pending=action;remaining=delay;due=performance.now()+delay;if(!paused)timer=setTimeout(()=>{timer=null;pending=null;dispatch(action);},delay);}
function pause(){if(!pending||paused)return;paused=true;remaining=Math.max(0,due-performance.now());clearTimeout(timer);timer=null;document.body.classList.add('paused');$('resume-round').textContent=['observe','opening'].includes(state.phase)?'Continue observing':'Continue round';$('pause-overlay').hidden=false;}
function resume(){if(!paused)return;paused=false;document.body.classList.remove('paused');$('pause-overlay').hidden=true;const action=pending;if(action)schedule(action,remaining);}
function dispatch(action){
  const next=transition(state,action);if(next===state)return;const old=state;state=next;render(old);runPhase(old,action);
}
function runPhase(old,action){
  if(action.type==='RESTART'){cancelTimer();paused=false;$('pause-overlay').hidden=true;document.body.classList.remove('paused');return;}
  if(state.phase==='opening'&&old.phase!=='opening')schedule({type:'OBSERVE'},TIMING.open);
  else if(state.phase==='observe'&&(old.phase!=='observe'||old.index!==state.index||old.revealed!==state.revealed))schedule({type:state.revealed?'HIDE':'ADVANCE'},state.revealed?TIMING.object:TIMING.gap);
  else if(state.phase==='remember'&&old.phase!=='remember')schedule({type:'REBUILD'},TIMING.remember);
  else if(state.phase==='result'&&old.phase!=='result'&&!state.won)schedule({type:'SPEAK'},TIMING.failure);
}
const SPRITES=[[44,44,278,308],[368,62,629,300],[680,14,894,322],[992,44,1191,315],[45,354,296,608],[357,375,582,598],[664,369,924,618],[1003,325,1192,627],[17,670,313,881],[356,648,608,896],[660,647,905,899],[939,665,1238,891],[5,963,343,1169],[358,922,645,1204],[680,910,873,1205],[948,923,1222,1187]];
function image(id,className=''){
  const el=document.createElement('span');el.className='object-image '+className;el.setAttribute('aria-hidden','true');
  const [x,y,right,bottom]=SPRITES[id],w=right-x,h=bottom-y,size=Math.max(w,h);
  const sprite=document.createElement('span');sprite.className='object-sprite';sprite.style.width=`${w/size*94}%`;sprite.style.height=`${h/size*94}%`;sprite.style.backgroundSize=`${1254/w*100}% ${1254/h*100}%`;sprite.style.backgroundPosition=`${x/(1254-w)*100}% ${y/(1254-h)*100}%`;el.append(sprite);return el;
}
function show(id,value){$(id).hidden=!value;}
function setText(id,value){$(id).textContent=value;}
function render(old={}){
  const p=state.phase,isResult=p==='result',isRebuild=p==='rebuild';
  document.body.dataset.phase=p;document.body.dataset.many=state.difficulty>8;setText('round-label',`ROUND ${String(state.round).padStart(2,'0')}`);setText('token-label',`${state.tokens} ${state.tokens===1?'Skip':'Skips'}`);
  $('token-balance').classList.toggle('earned',state.tokens>old.tokens);
  const titles={prepare:['A GAME OF MEMORY & NERVE','What stays with you?','Remember the objects. Rebuild the order. Earn your escape.'],opening:['01 / OBSERVE','Pay close attention.','Each object. Each position.'],observe:['01 / OBSERVE','Pay close attention.','Remember the objects in the order they appear.'],remember:['02 / REMEMBER','Now, hold it in your mind.','The box is closed. The order is yours to remember.'],rebuild:['03 / REBUILD','Put it back together.','Place the objects in the order you saw them.'],result:state.won?['04 / RESULT','Nothing out of place.','Perfect recall. A well-earned escape.']:['04 / RESULT','A detail slipped away.',`${state.correct.filter(Boolean).length} of ${state.difficulty} in the right place. Your speaking question is next.`],speaking:['YOUR SPEAKING QUESTION',state.won?'Your Skip. Your choice.':'Let the conversation begin.',''],skipped:['SKIP USED','This one is on the box.','One saved Skip. One question passed.']};
  const [eyebrow,title,description]=titles[p];setText('phase-label',eyebrow);setText('heading',title);setText('instruction',description);
  show('box-view',['prepare','opening','observe','remember'].includes(p));
  $('box-view').classList.toggle('open',['opening','observe'].includes(p));$('box-view').classList.toggle('closed-round',p==='remember');
  $('open-box').disabled=p!=='prepare'||!imageReady;
  show('observation',p==='observe');show('memory-seal',p==='remember');
  if(p==='observe'){
    const target=$('observed-object');target.replaceChildren();
    if(state.revealed){target.append(image(state.sequence[state.index]));$('object-caption').innerHTML=`<div class="object-name">${OBJECTS[state.sequence[state.index]].name}</div><p class="object-position">${String(state.index+1).padStart(2,'0')} / ${String(state.difficulty).padStart(2,'0')}</p>`;$('time-fill').style.animation='none';void $('time-fill').offsetWidth;$('time-fill').style.animation='';announce(`Object ${state.index+1} of ${state.difficulty}: ${OBJECTS[state.sequence[state.index]].name}`);}
    else{target.style.minHeight='';$('object-caption').replaceChildren();$('time-fill').style.animation='none';$('time-fill').style.transform='scaleX(0)';}
    if(state.revealed)$('time-fill').style.transform='';
  }else{$('observed-object').replaceChildren();$('object-caption').replaceChildren();}
  show('rebuild-view',isRebuild||(isResult&&!state.won));show('reward-view',isResult&&state.won);show('speaking-view',p==='speaking');show('skipped-view',p==='skipped');
  if(isRebuild||(isResult&&!state.won))renderRebuild(isResult);
  if(p==='speaking'){
    const q=QUESTIONS[state.question];setText('question-topic',q[0]);setText('question-text',q[1]);setText('question-followup',q[2]);show('skip-question',state.tokens>0);$('answered').className=state.tokens>0?'text-button':'primary';setText('speaking-note',state.tokens>0?'Answer aloud to keep your Skip for another question.':'Take a moment. Give a reason, a story, or an example.');
  }else if(p!=='skipped'){$('question-text').textContent='';$('question-followup').textContent='';}
  show('difficulty',p==='prepare');show('footer-status',p==='rebuild');show('restart-round',['opening','observe','remember','rebuild'].includes(p));
  // Timed observation has no modal distractions; backgrounding the tab pauses it.
  show('rules-button',!['opening','observe','remember'].includes(p));
  document.querySelectorAll('[data-difficulty]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.difficulty)===state.difficulty));
  if(p!==previousPhase){
    previousPhase=p;
    if(!['observe','opening'].includes(p))announce(`${title} ${description}`);
    if(['rebuild','result','prepare','skipped'].includes(p)&&old.phase)$('heading').focus({preventScroll:true});
    if(p==='speaking')$('question-text').focus({preventScroll:true});
  }
}
function renderRebuild(result){
  const slots=$('slots');slots.style.setProperty('--cols',state.difficulty>8?6:state.difficulty);slots.replaceChildren();
  state.slots.forEach((id,i)=>{
    const button=document.createElement('button');button.className=`slot ${id===null?'empty':'filled'} ${state.active===i?'active':''} ${result?(state.correct[i]?'correct':'incorrect'):''}`;button.dataset.slot=i;button.disabled=result;button.setAttribute('aria-pressed',state.active===i);button.setAttribute('aria-label',`Position ${i+1}${id!==null?`: ${OBJECTS[id].name}`:', empty'}${result?(state.correct[i]?', correct':', incorrect'):''}`);
    const number=document.createElement('span');number.className='slot-number';number.textContent=String(i+1).padStart(2,'0');button.append(number);
    if(id!==null){button.append(image(id));const name=document.createElement('span');name.className='object-label';name.textContent=OBJECTS[id].name;button.append(name);}
    if(result){const mark=document.createElement('span');mark.className='result-mark';mark.textContent=state.correct[i]?'✓':'×';button.append(mark);}
    button.onclick=()=>{dispatch({type:'SLOT',index:i});$('slots').children[i].focus({preventScroll:true});};slots.append(button);
  });
  const count=state.slots.filter(x=>x!==null).length;setText('filled-count',`${count} / ${state.difficulty}`);
  setText('selection-help',state.active!==null?(state.slots[state.active]===null?`Position ${state.active+1} selected. Choose an object or swap positions.`:`${OBJECTS[state.slots[state.active]].name} selected. Choose another position to swap.`):'Select objects in order. Select two positions to swap.');
  show('remove-object',!result&&state.active!==null&&state.slots[state.active]!==null);show('clear-order',!result&&count>0);
  $('pool').replaceChildren();
  if(!result)state.pool.forEach(id=>{const button=document.createElement('button');button.className='pool-object';button.dataset.object=id;button.disabled=state.slots.includes(id);button.setAttribute('aria-label',`${OBJECTS[id].name}${button.disabled?', placed':', place in sequence'}`);button.append(image(id));const label=document.createElement('span');label.className='object-label';label.textContent=OBJECTS[id].name;button.append(label);button.onclick=()=>{dispatch({type:'PLACE',id});const next=$('pool').querySelector('button:not(:disabled)');if(next)next.focus({preventScroll:true});else $('submit-order').focus({preventScroll:true});};$('pool').append(button);});
  $('pool').hidden=result;document.querySelector('.correction-bar').hidden=result;document.querySelector('.submit-row').hidden=result;
  $('submit-order').disabled=count!==state.difficulty;setText('submit-hint',count===state.difficulty?'Ready when you are.':`Place ${state.difficulty-count} more ${state.difficulty-count===1?'object':'objects'} to check.`);
}
$('open-box').onclick=()=>dispatch({type:'START'});
document.querySelectorAll('[data-difficulty]').forEach(el=>el.onclick=()=>dispatch({type:'DIFFICULTY',value:Number(el.dataset.difficulty)}));
$('remove-object').onclick=()=>{const slot=state.active;dispatch({type:'REMOVE'});$('slots').children[slot]?.focus({preventScroll:true});};
$('clear-order').onclick=()=>{dispatch({type:'CLEAR'});$('pool').querySelector('button')?.focus({preventScroll:true});};
$('submit-order').onclick=()=>dispatch({type:'SUBMIT'});$('reveal-question').onclick=()=>dispatch({type:'SPEAK'});$('skip-question').onclick=()=>dispatch({type:'SKIP'});$('answered').onclick=()=>dispatch({type:'NEXT'});$('next-round').onclick=()=>dispatch({type:'NEXT'});
$('rules-button').onclick=()=>$('rules').showModal();$('close-rules').onclick=$('got-it').onclick=()=>$('rules').close();
$('restart-round').onclick=()=>{pause();$('pause-overlay').hidden=true;$('restart-dialog').showModal();};
$('cancel-restart').onclick=()=>$('restart-dialog').close();
$('restart-dialog').addEventListener('close',()=>{if(paused)resume();});
$('confirm-restart').onclick=()=>{dispatch({type:'RESTART'});$('restart-dialog').close();};
$('resume-round').onclick=resume;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.phase==='rebuild'&&!$('rules').open&&!$('restart-dialog').open){dispatch({type:'DESELECT'});}if((e.key==='Delete'||e.key==='Backspace')&&state.phase==='rebuild'&&state.active!==null&&!$('rules').open&&!$('restart-dialog').open){e.preventDefault();const slot=state.active;dispatch({type:'REMOVE'});$('slots').children[slot]?.focus({preventScroll:true});}});
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{announce('Fullscreen is unavailable. Use your browser fullscreen command.');}};
document.addEventListener('fullscreenchange',()=>$('fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen'));
render();
