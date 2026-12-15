export const OBJECTS = ['Apple','Mug','Bell','Cactus','Banana','Gem','Shell','Bottle','Camera','Basketball','Feather','Teapot','Planet','Umbrella','Hourglass','Star'].map((name,id)=>({id,name}));
export const DIFFICULTIES = [6,8,10,12];
export const TIMING = {open:1000, object:2600, gap:350, remember:1800, failure:2000};
export const QUESTIONS = [
  ['Small turning points','Tell us about a small decision that made a bigger difference than you expected.','What changed because of it?'],
  ['A different perspective','Describe something you used to believe but have changed your mind about.','What helped you see it differently?'],
  ['Worth your time','What is something you enjoy that other people might consider a waste of time?','Explain what you get from it.'],
  ['An unexpected lesson','Tell us about a time you learned something from a person you did not expect to learn from.','Why has that lesson stayed with you?'],
  ['A place to return to','Describe a place that has a particular meaning for you.','What would we notice if we went there with you?'],
  ['Everyday design','What everyday object would you redesign, and how?','Explain the problem your version would solve.'],
  ['A good conversation','What makes a conversation memorable for you?','Think of one that stayed with you.'],
  ['Starting again','Tell us about something you were not good at when you first tried it.','What helped you keep going—or decide to stop?'],
  ['A little more freedom','If you had one extra free afternoon each week, how would you spend it?','Why would that be worthwhile?'],
  ['Hidden effort','What looks easy until you actually try it?','Use your own experience to explain.'],
  ['The advice gap','What advice is easy to give but difficult to follow?','Why do you think people struggle with it?'],
  ['A familiar ritual','Describe a small routine that makes your day better.','What would you miss if you stopped doing it?'],
  ['A new arrival','What would you want someone moving to your city to understand?','Go beyond the advice they would find in a guidebook.'],
  ['Good company','What qualities make someone enjoyable to work with?','Give an example of those qualities in action.'],
  ['An overlooked skill','What useful skill deserves more attention in education?','How could students practise it?'],
  ['Something to keep','Choose an ordinary possession you would find difficult to give away.','Tell us the story behind it.'],
  ['A welcome surprise','Tell us about something you expected to dislike but ended up enjoying.','What surprised you?'],
  ['Room for improvement','What small change would improve daily life at your university?','Who would benefit, and how?'],
  ['Learning from mistakes','Describe a mistake that taught you something useful.','What would you do differently now?'],
  ['Your kind of adventure','What would count as an adventure for you at this point in your life?','Explain why it would take you outside your routine.'],
  ['A recommendation','Recommend something you have read, watched, or listened to recently.','Who would enjoy it, and why?'],
  ['A moment of kindness','Tell us about a thoughtful thing someone did for you or someone else.','What made it meaningful?'],
  ['Making space','What would you like to make more time for, and what gets in the way?','Suggest a realistic first step.'],
  ['First impressions','Tell us about a time your first impression of a person or place was wrong.','What changed your view?'],
  ['Something worth sharing','What is something you could teach the rest of the class?','Explain how a beginner could get started.'],
  ['The value of quiet','When do you find being alone helpful?','Describe what that time allows you to do or think about.'],
  ['A tradition of your own','What tradition would you like to start with your friends or family?','What would make people want to keep it going?'],
  ['A better day','Describe a day that went well for reasons you did not plan.','Which part would you like to experience again?'],
  ['Taking a chance','Tell us about a time you did something despite feeling uncertain.','What did you learn from the outcome?'],
  ['A useful limit','Can a limitation sometimes make you more creative?','Explain with an example from your own life or something you have seen.'],
  ['Changing habits','What makes a new habit difficult to maintain?','Describe an approach that has helped you.'],
  ['A good question','What is a question you wish people asked each other more often?','Explain what it could help us understand.']
];
export function shuffled(items, random=Math.random) {
  const result=[...items];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
export function initialState(){return {phase:'prepare',difficulty:6,round:1,tokens:0,sequence:[],pool:[],slots:[],index:0,revealed:false,active:null,correct:[],won:false,question:null,questionDeck:[],paused:false};}
export function transition(s,a,random=Math.random){
  switch(a.type){
    case 'DIFFICULTY': return s.phase==='prepare'&&DIFFICULTIES.includes(a.value)?{...s,difficulty:a.value}:s;
    case 'START': {
      if(s.phase!=='prepare')return s;
      const sequence=shuffled(OBJECTS.map(x=>x.id),random).slice(0,s.difficulty);
      let pool=shuffled(sequence,random);
      if(pool.every((id,i)=>id===sequence[i]))pool=[...pool.slice(1),pool[0]];
      return {...s,phase:'opening',sequence,pool,slots:Array(s.difficulty).fill(null),index:0,revealed:false,active:null,correct:[],won:false,question:null,paused:false};
    }
    case 'OBSERVE':return s.phase==='opening'?{...s,phase:'observe',revealed:true}:s;
    case 'HIDE':return s.phase==='observe'&&s.revealed?{...s,revealed:false}:s;
    case 'ADVANCE':return s.phase==='observe'&&!s.revealed?(s.index+1<s.sequence.length?{...s,index:s.index+1,revealed:true}:{...s,phase:'remember'}):s;
    case 'REBUILD':return s.phase==='remember'?{...s,phase:'rebuild',active:null}:s;
    case 'PLACE':{
      if(s.phase!=='rebuild'||!s.pool.includes(a.id)||s.slots.includes(a.id))return s;
      const index=s.active===null?s.slots.indexOf(null):s.active;
      if(index<0)return s;
      const slots=[...s.slots];slots[index]=a.id;
      return {...s,slots,active:null};
    }
    case 'SLOT':{
      if(s.phase!=='rebuild'||!Number.isInteger(a.index)||a.index<0||a.index>=s.slots.length)return s;
      if(s.active===null)return {...s,active:a.index};
      if(s.active===a.index)return {...s,active:null};
      const slots=[...s.slots];[slots[s.active],slots[a.index]]=[slots[a.index],slots[s.active]];
      return {...s,slots,active:null};
    }
    case 'REMOVE':{
      if(s.phase!=='rebuild'||s.active===null)return s;
      const slots=[...s.slots];slots[s.active]=null;return {...s,slots,active:null};
    }
    case 'DESELECT':return s.phase==='rebuild'?{...s,active:null}:s;
    case 'CLEAR':return s.phase==='rebuild'?{...s,slots:Array(s.difficulty).fill(null),active:null}:s;
    case 'SUBMIT':{
      if(s.phase!=='rebuild'||s.slots.some(x=>x===null))return s;
      const correct=s.sequence.map((id,i)=>id===s.slots[i]);const won=correct.every(Boolean);
      const questionDeck=s.questionDeck.length?[...s.questionDeck]:shuffled(QUESTIONS.map((_,i)=>i),random);
      const question=questionDeck.shift();
      return {...s,phase:'result',correct,won,tokens:s.tokens+(won?1:0),active:null,question,questionDeck};
    }
    case 'SPEAK':return s.phase==='result'?{...s,phase:'speaking'}:s;
    case 'SKIP':return s.phase==='speaking'&&s.tokens>0?{...s,phase:'skipped',tokens:s.tokens-1}:s;
    case 'NEXT':return ['speaking','skipped'].includes(s.phase)?{...initialState(),round:s.round+1,tokens:s.tokens,difficulty:s.difficulty,questionDeck:s.questionDeck}:s;
    case 'RESTART':return {...initialState(),round:s.round,tokens:s.tokens,difficulty:s.difficulty,questionDeck:s.questionDeck};
    default:return s;
  }
}
