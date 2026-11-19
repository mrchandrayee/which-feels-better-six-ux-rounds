(()=>{
const rounds=[
{q:'Which toggle feels better?',correct:'B',tag:'SLOW-MO · SPRING + STRETCH',title:'B is a spring, not a slide.',text:'The toggle stretches, overshoots, then settles like a real switch. The spring gives the interaction a little physical weight.',key:'B · a spring, not a slide'},
{q:'Which like feels better?',correct:'A',tag:'SLOW-MO · TAP FEEDBACK',title:'A gives the tap a payoff.',text:'The heart pops and a burst radiates outward. The feedback tells you the tap landed.',key:'A · pop and burst'},
{q:'Which menu opens better?',correct:'A',tag:'SLOW-MO · SPATIAL ORIGIN',title:'A grows from the button.',text:'The menu expands from the control that opened it. The spatial origin makes the relationship between button and menu clear.',key:'A · grows from the button'},
{q:'Wrong password. Which one?',correct:'B',tag:'SLOW-MO · MOTION AS MEANING',title:'B shakes: no.',text:'The field shakes to communicate the error. Motion carries meaning before the user reads the error message.',key:'B · the field shakes no'},
{q:'Which tab bar feels better?',correct:'A',tag:'SLOW-MO · CONTINUITY',title:'A lets the pill slide across.',text:'The active pill moves between tabs, preserving continuity so your eye can follow the selection.',key:'A · the pill slides across'},
{q:'Deleting a row. Which one?',correct:'B',tag:'SLOW-MO · NO JUMPS',title:'B closes the gap smoothly.',text:'The removed row collapses and the remaining content moves into place. Nothing jumps, so you never lose your place.',key:'B · the gap closes smoothly'}
];
let index=0,score=0,answered=false;
const $=id=>document.getElementById(id);
function demoMarkup(n,choice){
 if(n===0)return `<div class="toggle ${choice==='B'?'b':''} ${choice==='B'?'stretch':''}"><span class="knob"></span></div>`;
 if(n===1)return `<div class="heart ${choice==='A'?'pop burst':''}">♡</div>`;
 if(n===2)return `<div class="menu-demo ${choice==='A'?'a':'b'} ${choice==='A'?'open':''}"><div class="menu-pop"><span>♧ &nbsp; Share</span><span>✎ &nbsp; Edit</span><span class="delete">▣ &nbsp; Delete</span></div><button class="menu-button">×</button></div>`;
 if(n===3)return `<div class="password-demo ${choice==='B'?'shake':''}"><label>Password</label><input type="password" value="password" readonly><p class="wrong-text">Wrong password</p><button class="login">Log in</button></div>`;
 if(n===4)return `<div class="tabbar ${choice==='B'?'b':''}"><span class="pill" style="transform:translateX(${choice==='A'?0:0}px)"></span><span class="tabicon active">⌂</span><span class="tabicon">⌕</span><span class="tabicon">♡</span><span class="tabicon">♙</span></div>`;
 return `<div class="delete-list ${choice==='B'?'b':'a'} ${choice==='B'?'removing':''}"><div class="delete-row first"><span class="dot"></span><span class="copy"><b>Mia</b><small>See you at 8</small></span></div><div class="delete-row"><span class="dot" style="background:#293958"></span><span class="copy"><b>Noor</b><small>Love it</small></span></div></div>`;
}
function render(){
 const r=rounds[index];$('round').textContent=`ROUND ${index+1} / 6`;$('question').textContent=r.q;
 $('progress').innerHTML=rounds.map((_,i)=>`<i class="${i<index?'done':i===index?'current':''}"></i>`).join('');
 ['A','B'].forEach(c=>{const btn=$('choice'+c);btn.className='choice';btn.disabled=false;btn.querySelector('.mark').textContent='○';btn.querySelector('.mark').style.opacity='0';$('demo'+c).innerHTML=demoMarkup(index,c)});
 $('hint').hidden=false;$('feedback').hidden=true;$('choices').hidden=false;$('answerKey').hidden=true;answered=false;
}
function choose(c){
 if(answered)return;answered=true;const r=rounds[index],correct=c===r.correct;if(correct)score++;
 ['A','B'].forEach(x=>{const b=$('choice'+x);b.disabled=true;b.classList.add(x===r.correct?'correct':x===c?'wrong':'');b.querySelector('.mark').textContent=x===r.correct?'✓':'×';b.querySelector('.mark').style.opacity='1'});
 $('hint').hidden=true;$('feedback').hidden=false;$('tag').textContent=r.tag;$('answerTitle').textContent=(correct?'✓ Correct — ':'Not quite — ')+r.title;$('answerText').textContent=r.text;$('next').textContent=index===5?'See answer key →':'Next round →';
}
$('choiceA').addEventListener('click',()=>choose('A'));$('choiceB').addEventListener('click',()=>choose('B'));
$('replay').addEventListener('click',()=>{['A','B'].forEach(c=>{$('demo'+c).innerHTML=demoMarkup(index,c)})});
$('next').addEventListener('click',()=>{if(index<5){index++;render()}else showKey()});
function showKey(){$('choices').hidden=true;$('hint').hidden=true;$('feedback').hidden=true;$('intro').hidden=true;$('answerKey').hidden=false;$('keyRows').innerHTML=rounds.map((r,i)=>`<div class="key-row"><b>0${i+1}</b><span><strong>${['Toggle','Like button','Menu','Wrong password','Tab bar','Delete'][i]}</strong><small>${r.key}</small></span><i>✓</i></div>`).join('');$('score').textContent=`Your score: ${score} out of 6`;}
$('restart').addEventListener('click',()=>{index=0;score=0;$('intro').hidden=false;render()});
render();
})();