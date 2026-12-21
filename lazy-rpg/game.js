
{
const $=id=>document.getElementById(id);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const BASE=[
 {n:'이불 밖은 위험해',s:'ghost',c:'#ffffff',hp:40,atk:[5,9],lines:['포근함 공격! 5분만 더 자고 싶어진다','"오늘 춥대" 속삭임 공격!'],intro:'나가지 마… 밖은 춥고 세상은 귀찮아…'},
 {n:'세수 슬라임',s:'slime',c:'#7fd6ff',hp:45,atk:[5,10],lines:['찬물 튀기기 공격!','"어차피 아무도 안 봐" 공격!'],intro:'물 차갑지~? 그냥 눈곱만 떼고 가자~'},
 {n:'숙제 드래곤',s:'dragon',c:'#8be07a',hp:80,atk:[9,15],lines:['"마감 3분 전" 브레스!','끝없는 문제 꼬리치기!','"이거 시험에 나옴" 포효!'],intro:'크하하! 내 꼬리는 문제 30번까지 이어져 있다!'},
 {n:'방청소 골렘',s:'golem',c:'#c9a37a',hp:70,atk:[8,13],lines:['옷 더미 던지기!','"어차피 또 어질러져" 공격!'],intro:'나는… 네가 3주 동안 쌓은 옷으로 만들어졌다…'},
 {n:'설거지 고블린',s:'goblin',c:'#ffa94d',hp:55,atk:[6,12],lines:['기름때 공격! 의욕이 미끄러진다','컵 쌓기 탑 공격!'],intro:'그릇은 내일의 너에게 맡겨라, 키킥.'},
];
const MIDS=[
 {n:'스마트폰 요괴',s:'phone',c:'#3b3f5c',hp:110,atk:[8,14],sp:'drain',spl:'알림 폭탄! 집중력이 산산조각 났다… (필살기 게이지 0)',lines:['"5초만 보자" 무한 스크롤!','쇼츠 연속 재생 공격!','단톡방 알림 300개!'],intro:'띠링~ 딱 5분만 보고 해. 진짜 5분만~',say:'딱 5분만 보고 하자~'},
 {n:'월요병 거인',s:'golem',c:'#6b7a99',hp:130,atk:[10,15],sp:'heavy',spl:'"월요일 아침" 지진 펀치! (엄청난 피해)',lines:['주말 끝 한숨 공격!','"벌써 월요일?" 절망 파동!'],intro:'주말은… 끝났다… 크르르…',say:'주말은 끝났다…'},
 {n:'시험기간 리치',s:'ghost',c:'#a6e3c4',hp:115,atk:[9,14],sp:'heal',spl:'벼락치기 흑마법! 리치의 체력이 회복된다',lines:['"범위 어디까지야?" 혼란 공격!','밤샘 저주!'],intro:'시험은 내일이다… 크크크… 아직 한 장도 안 봤지?',say:'시험은 내일이다…'},
 {n:'배고픔 하마',s:'goblin',c:'#c58cff',hp:105,atk:[8,13],sp:'steal',spl:'간식 강탈! 간식을 하나 빼앗겼다',lines:['꼬르륵 함성!','"뭐 먹을까" 고민 지옥!'],intro:'그 간식… 나한테 주면 안 잡아먹지~',say:'간식 내놔~'},
];
const BOSS={n:'귀찮음 마왕',s:'boss',c:'#5c5470',boss:true,hp:150,atk:[10,18],lines:['"아 몰라" 파동!','"그냥 누워" 최면술!','"5분만…" 무한 루프!','"내일의 내가 하겠지" 저주!'],intro:'모든 귀찮음은 나에게서 태어난다…'};
const PRO=[['','옛날 옛적, 이불 왕국에 한 용사가 살았다.','bed'],['','용사의 소원은 단 하나.\n오늘 할 일을 다 끝내고 마음 편히 집에서 쉬는 것.','wish'],['귀찮음 마왕','크하하하! 이 세상의 모든 할 일에 저주를 내리노라!','curse'],['','할 일들이 전부 몬스터로 변해 버렸다!','transform'],['','몬스터를 모두 물리치면 마왕이 모습을 드러낸다고 한다.','march'],['용사','…일단 이불부터 나가야겠다.','wake']];
const BOSSIN=[['','땅이 흔들린다… 하늘이 회색으로 물든다.','quake'],['귀찮음 마왕','제법이구나, 용사. 내 부하들을 전부 해치우다니.','boss'],['귀찮음 마왕','하지만 솔직히 말해 봐라.\n너도 그냥… 집에 가서 눕고 싶지 않으냐?','bosstalk'],['용사','…맞아. 그래서 너를 빨리 끝내고 집에 갈 거다!','resolve']];
const ENDS={
 perfect:{name:'완벽한 하루',hint:'한 번도 미루지 않고, 쓰러지지도 않고 승리'},
 normal:{name:'그래도 해냈다',hint:'어쨌든 마왕을 물리쳤다'},
 guts:{name:'오뚝이 용사',hint:'두 번 이상 쓰러지고도 승리'},
 lazy:{name:'미루기 장인',hint:'세 번 이상 미루고 승리'},
 nap:{name:'마왕과 낮잠',hint:'마왕의 유혹에 넘어간다'},
 snack:{name:'간식 동맹',hint:'마왕에게 간식을 나눠 준다'},
};
const ENDSCN={
 perfect:[['귀찮음 마왕','이럴 수가… 단 한 번도 미루지 않았다고?!','bossdie'],['','전설의 부지런한 용사의 이야기는 왕국 곳곳에 퍼졌다.','free'],['','용사는 당당하게 집으로 돌아갔다.','home'],['용사','오늘은 진짜 푹 쉴 자격이 있어.','sleep']],
 normal:[['귀찮음 마왕','크윽… 이렇게 부지런한 용사는 처음이다…','bossdie'],['','마왕이 사라지자 할 일 몬스터들의 저주도 모두 풀렸다.','free'],['','용사는 집으로 돌아가 이불 속에 쏙 들어갔다.','sleep'],['','하지만 내일이 되면… 귀찮음은 다시 태어난다.','reborn']],
 guts:[['귀찮음 마왕','몇 번을 쓰러뜨려도… 왜 계속 일어나는 거냐…','bossdie'],['','용사는 몇 번이나 침대로 돌아갔지만, 매번 다시 일어났다.','wake'],['','넘어져도 다시 일어나는 것. 그게 진짜 용기였다.','home'],['용사','오늘 진짜 힘들었다… 잘 자자.','sleep']],
 lazy:[['귀찮음 마왕','크윽… 결국 해냈구나…','bossdie'],['','…그런데 마왕을 물리치고 보니 이미 해가 져 있었다.','sunset'],['용사','미룬 일들이 내일 두 배로 돌아오는 건… 아니겠지?','sunset'],['','저 멀리서 두 배로 커진 귀찮음들이 눈을 번뜩였다.','reborn']],
 nap:[['용사','…사실 나도 눕고 싶긴 했어.','offer'],['','용사와 마왕은 나란히 누워 달콤한 낮잠을 잤다.','nap'],['','눈을 떠 보니 깜깜한 밤. 할 일 몬스터들이 전부 되살아나 있었다…','reborn'],['귀찮음 마왕','크크… 내일도 같이 자자.','reborn']],
 snack:[['용사','마왕, 이거 먹고 기운 내.','snack'],['귀찮음 마왕','이… 이건 초코과자?! 아무도 나한테 이런 걸 준 적이 없었는데…','snack'],['','마왕의 몸에서 따뜻한 빛이 나기 시작했다!','glow'],['쉬는 시간 요정','고마워. 이제부터 네가 쉴 땐 내가 지켜 줄게.','fairy'],['','용사는 할 일과 쉬는 시간 사이의 균형을 찾았다.','home']],
};
const END=[['귀찮음 마왕','크윽… 이렇게 부지런한 용사는 처음이다…','bossdie'],['','마왕이 사라지자 할 일 몬스터들의 저주도 모두 풀렸다.','free'],['','용사는 마침내 집으로 돌아갔다.','home'],['','그리고 이불 속에 쏙 들어갔다.\n이번엔 죄책감 없이.','sleep'],['','하지만 내일이 되면… 귀찮음은 다시 태어난다.','reborn']];
const SHAPES=['slime','goblin','golem','ghost','dragon'],COLORS=['#ff8fab','#b197fc','#ffd43b','#63e6be','#ff922b','#74c0fc'];
let S;
function lineup(day){const a=MIDS[(day*2-2)%MIDS.length],b=MIDS[(day*2-1)%MIDS.length],mk=m=>({...m,cur:m.hp,done:false}),mm=m=>({...mk(m),mid:true});return[mk(BASE[0]),mk(BASE[1]),mm(a),mk(BASE[2]),mk(BASE[3]),mk(BASE[4]),mm(b)]}
function fresh(day=1){return{lv:1,xp:0,hp:80,max:80,charge:0,gold:0,bag:['bar'],up:{atk:0,hp:0,def:0,crit:0,heal:0},kills:0,day:1,post:0,faints:0,offer:false,guard:false,mons:lineup(day),i:0,log:`${BASE[0].n}: "${BASE[0].intro}"\n\n무엇을 할까?`}}
function newDay(){const o=S;S=fresh((o.day||1)+1);Object.assign(S,{lv:o.lv,xp:o.xp,max:o.max,hp:o.max,kills:o.kills,gold:o.gold||0,bag:o.bag||[],up:o.up||S.up,day:(o.day||1)+1});const k=1+(S.day-1)*.4,ak=1+(S.day-1)*.22;S.mons.forEach(m=>{m.hp=Math.round(m.hp*k);m.cur=m.hp;m.atk=m.atk.map(a=>Math.round(a*ak))});S.log=`${S.day}일째 아침. 귀찮음이 다시 태어났다! (몬스터 강화)\n\n${S.mons[0].n}: "${S.mons[0].intro}"`;render()}
let sq=[],sdone=null;
let stitle='',tw=null,full='';
const RM=!!window.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const HERO=(f='n')=>`<svg viewBox="-6 -10 118 122" data-face="${f}">${$('hsvg').innerHTML}</svg>`;
const BED=`<svg viewBox="0 0 200 110"><rect x="6" y="40" width="12" height="66" rx="4" fill="#8a5a3b" stroke="#2b1a12" stroke-width="4"/><rect x="182" y="60" width="12" height="46" rx="4" fill="#8a5a3b" stroke="#2b1a12" stroke-width="4"/><rect x="14" y="70" width="172" height="20" rx="4" fill="#fff" stroke="#2b1a12" stroke-width="4"/><ellipse cx="44" cy="62" rx="24" ry="12" fill="#fff" stroke="#2b1a12" stroke-width="4"/><circle cx="48" cy="52" r="17" fill="#ffd8b5" stroke="#2b1a12" stroke-width="4"/><path d="M33 46q15-18 30 0" fill="#2b1a12"/><path d="M40 55q4 3 8 0M52 55q4 3 8 0" stroke="#2b1a12" stroke-width="3" fill="none"/><path d="M64 60q60-14 124 4v22H64z" fill="#ff8fab" stroke="#2b1a12" stroke-width="4"/></svg>`;
const HOUSE=`<svg viewBox="0 0 100 100"><path d="M10 48L50 12l40 36" fill="#d9432b" stroke="#2b1a12" stroke-width="5" stroke-linejoin="round"/><rect x="20" y="46" width="60" height="48" fill="#fff4e0" stroke="#2b1a12" stroke-width="5"/><rect x="42" y="64" width="16" height="30" fill="#8a5a3b" stroke="#2b1a12" stroke-width="4"/><rect x="26" y="56" width="12" height="12" fill="#ffcf33" stroke="#2b1a12" stroke-width="3"/><rect x="62" y="56" width="12" height="12" fill="#ffcf33" stroke="#2b1a12" stroke-width="3"/></svg>`;
const A=(html,st,cls='')=>`<div class="a ${cls}" style="${st}">${html}</div>`;
const stars=()=>[8,22,40,63,77,90,15,55].map((x,i)=>`<i class="star" style="left:${x}%;top:${8+(i*13)%40}%;animation-delay:${i*.3}s"></i>`).join('');
const zz=(x,y)=>`<div style="position:absolute;left:${x}%;top:${y}%"><span class="zz">Z</span><span class="zz">z</span><span class="zz">z</span></div>`;
const mons=(cls,delay)=>BASE.map((m,i)=>A(monSVG(m),`left:${4+i*19}%;bottom:16%;width:16%;animation-delay:${i*delay}s`,cls)).join('');
const BOSSV=()=>monSVG(BOSS);
const FX={
 bed:['night',()=>stars()+'<div class="gr"></div>'+A(BED,'left:22%;bottom:10%;width:56%')+zz(36,18)],
 wish:['night',()=>stars()+'<div class="gr"></div>'+A(BED,'left:4%;bottom:10%;width:44%')+zz(16,22)+A(HOUSE,'right:10%;top:12%;width:26%','pop bob')+`<div class="say pop" style="right:6%;bottom:12%">집에서 쉬고 싶다…</div>`],
 curse:['dark',()=>A(BOSSV(),'left:32%;bottom:6%;width:36%;filter:brightness(.35)','rise bob')],
 transform:['dark',()=>'<div class="gr"></div>'+mons('pop',.25)],
 march:['day',()=>'<div class="gr"></div>'+A(BOSSV(),'left:38%;top:4%;width:22%;opacity:.35','bob')+mons('bob',.2)],
 wake:['day',()=>'<div class="gr"></div>'+A(BED,'left:2%;bottom:10%;width:40%')+A(HERO('atk'),'left:52%;bottom:14%;width:22%','jump')+`<div class="say pop" style="left:74%;top:16%;animation-delay:.6s">영차!</div>`],
 quake:['grey',()=>'<div class="gr"></div>'+A(HERO(),'left:10%;bottom:14%;width:20%','bob')],
 boss:['grey',()=>'<div class="gr"></div>'+A(HERO(),'left:6%;bottom:14%;width:18%')+A(BOSSV(),'right:8%;bottom:10%;width:42%','rise')],
 bosstalk:['grey',()=>'<div class="gr"></div>'+A(BOSSV(),'left:24%;bottom:2%;width:52%','bob')],
 resolve:['grey',()=>'<div class="gr"></div>'+A(HERO('atk'),'left:30%;bottom:12%;width:30%','step')+A(BOSSV(),'right:2%;bottom:10%;width:30%;opacity:.8')],
 bossdie:['grey',()=>'<div class="gr"></div>'+A(BOSSV(),'left:28%;bottom:8%;width:44%','die')],
 free:['gold',()=>'<div class="gr"></div>'+mons('fade',.3)+[10,30,50,70,90].map((x,i)=>`<i class="spark" style="left:${x}%;bottom:${30+i*5}%;animation-delay:${i*.25}s"></i>`).join('')],
 home:['gold',()=>'<div class="gr"></div>'+A(HOUSE,'right:6%;bottom:16%;width:28%')+A(HERO('win'),'left:0;bottom:16%;width:18%','walk')],
 sleep:['night',()=>stars()+'<div class="gr"></div>'+A(BED,'left:22%;bottom:10%;width:56%')+zz(36,18)+`<div class="say pop" style="right:6%;top:14%;animation-delay:.5s">행복해…</div>`],
 reborn:['night',()=>stars()+'<div class="gr"></div>'+[18,44,70].map((x,i)=>`<div class="a blink" style="left:${x}%;bottom:26%;animation-delay:${i*.6}s"><svg width="44" height="16"><circle cx="8" cy="8" r="6" fill="#ff4d4d"/><circle cx="36" cy="8" r="6" fill="#ff4d4d"/></svg></div>`).join('')],

 midin:['dark',()=>'<div class="gr"></div>'+A(HERO(),'left:8%;bottom:14%;width:18%','bob')+(fxMon?A(monSVG(fxMon),'right:10%;bottom:8%;width:34%;filter:brightness(.3)','rise'):'')],
 midtalk:['grey',()=>'<div class="gr"></div>'+(fxMon?A(monSVG(fxMon),'left:36%;bottom:8%;width:28%','zoom')+`<div class="say pop" style="right:6%;top:14%;animation-delay:.5s">${esc(fxMon.say||'')}</div>`:'')],
 offer:['grey',()=>'<div class="gr"></div>'+A(BED,'left:2%;bottom:10%;width:42%','pop')+A(BOSSV(),'right:8%;bottom:8%;width:28%','bob')+`<div class="say pop" style="right:34%;top:24%;animation-delay:.4s">같이 누울래…?</div>`],
 nap:['night',()=>stars()+'<div class="gr"></div>'+A(BED,'left:6%;bottom:10%;width:50%')+A(BOSSV(),'right:10%;bottom:6%;width:28%;transform:rotate(-75deg)','')+zz(30,20)+zz(70,26)],
 snack:['grey',()=>'<div class="gr"></div>'+A(HERO(),'left:8%;bottom:14%;width:20%')+A('<svg viewBox="0 0 40 30"><rect x="2" y="4" width="36" height="22" rx="4" fill="#8a5a3b" stroke="#2b1a12" stroke-width="3"/><path d="M8 10h24M8 16h24M8 22h24" stroke="#5a3a24" stroke-width="2"/></svg>','left:32%;bottom:40%;width:9%','toss')+A(BOSSV(),'right:8%;bottom:8%;width:34%','bob')],
 glow:['gold',()=>'<div class="gr"></div>'+A(BOSSV(),'left:30%;bottom:8%;width:40%','die')],
 fairy:['gold',()=>'<div class="gr"></div>'+A(monSVG({s:'ghost',c:'#ffe3f6'}),'left:36%;bottom:26%;width:28%','pop bob')+[14,30,66,84].map((x,i)=>`<i class="spark" style="left:${x}%;bottom:${40+i*6}%;animation-delay:${i*.3}s"></i>`).join('')+A(HERO(),'left:8%;bottom:14%;width:16%','')],
 sunset:['dusk',()=>'<div class="gr"></div>'+A(HOUSE,'right:8%;bottom:16%;width:16%')+A(HERO(),'left:20%;bottom:14%;width:18%','bob')],
 title:['night',()=>stars()+'<div class="gr"></div>'+`<div class="a zoom" style="left:0;right:0;top:16%;text-align:center;line-height:1.1;font:400 clamp(34px,8vw,64px) 'Black Han Sans';color:#ffcf33;-webkit-text-stroke:2px #2b1a12;text-shadow:0 5px 0 #2b1a12">귀찮음 RPG</div><div class="a" style="left:0;right:0;top:52%;text-align:center;line-height:1.2;color:#fff;font-size:clamp(15px,2.6vw,20px);animation:tw 1s infinite alternate">▶ 눌러서 시작</div>`+A(HERO(),'left:8%;bottom:10%;width:14%','bob')+A(monSVG(BASE[2]),'right:8%;bottom:10%;width:16%','bob')],
 end:['gold',()=>`<div class="a zoom" style="left:0;right:0;top:10%;text-align:center;line-height:1.2;font:400 clamp(30px,7vw,56px) 'Black Han Sans';color:#2b1a12">THE END</div>`+'<div class="gr"></div>'+A(HERO('win'),'left:41%;bottom:14%;width:18%','bob')],
};
let chosen=false;
function scene(lines,title,done){setTimeout(syncMusic,0);sq=lines.slice();sdone=done||null;stitle=title||'';$('story').classList.add('on');adv()}
let auto=false,at=null;try{auto=localStorage.getItem('lazyrpgAuto')==='1'}catch(e){}
function autoUI(){const b=$('sauto');b.classList.toggle('on',auto);b.setAttribute('aria-pressed',auto);b.textContent=auto?'오토 ON':'오토'}
let tts=null,voiceOn=true,spP=null,tok=0;try{voiceOn=localStorage.getItem('lazyrpgVoice')!=='0'}catch(e){}
const VOICES={'':'rounded','용사':'airy','귀찮음 마왕':'buttery'};
const VO=k=>({voice:VOICES[k]||'glassy',rate:1});
let ttsWait=0;
const WS=('speechSynthesis' in window)?window.speechSynthesis:null;let wsVoice=null;
function pickVoice(){if(!WS)return;const v=WS.getVoices().filter(x=>/^ko/i.test(x.lang));wsVoice=v.find(x=>/google/i.test(x.name))||v.find(x=>/heami|yuna|sunhi|korean/i.test(x.name))||v[0]||null;vUI()}
if(WS){setTimeout(pickVoice,0);try{WS.addEventListener('voiceschanged',pickVoice)}catch(e){}}
const WSP=k=>k===''?{pitch:1,rate:1}:k==='용사'?{pitch:1.35,rate:1.05}:k==='귀찮음 마왕'?{pitch:.45,rate:.85}:{pitch:1.7,rate:1};
function wsSay(spk,text){return new Promise(res=>{try{WS.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/\n/g,' '));u.lang='ko-KR';if(wsVoice)u.voice=wsVoice;const p=WSP(spk);u.pitch=p.pitch;u.rate=p.rate;
 u.onstart=()=>{duck(true);document.querySelectorAll('#tvoice').forEach(b=>b.classList.add('talk'))};
 const done=()=>{duck(false);document.querySelectorAll('#tvoice').forEach(b=>b.classList.remove('talk'));res()};u.onend=done;u.onerror=done;
 WS.speak(u);setTimeout(done,Math.max(4000,text.length*260))}catch(e){res()}})}
function canVoice(){return !!(tts||WS)}
function say(spk,text){spP=null;if(!voiceOn||!text)return null;
 if(!tts){if(WS){spP=wsSay(spk,text);return spP}return null}
 if(Date.now()<ttsWait)return null;
 const v=VO(spk),p=tts.speak([{text:String(text).replace(/\n/g,' '),voice:v.voice,rate:v.rate,language:'ko'}]).catch(e=>{const c=e&&e.code;if(c==='not_granted'){tts=null;vUI()}else if(c==='rate_limited')ttsWait=Date.now()+15000});spP=p;return p}
function hush(){try{tts&&tts.stop()}catch(e){}try{WS&&!tts&&WS.cancel()}catch(e){}}
function vUI(){document.querySelectorAll('#tvoice').forEach(b=>{b.hidden=false;b.classList.toggle('off',!voiceOn);b.textContent=voiceOn?'나레이션 ON':'나레이션 OFF';b.setAttribute('aria-pressed',voiceOn)})}
let curFx='',spAt=0;
function schedule(){clearTimeout(at);at=null;const b=$('sauto');b.classList.add('wait');const my=++tok;
 if(curFx==='title'||!auto||!$('story').classList.contains('on')||$('story').classList.contains('choosing'))return;
 const minMs=1200+full.length*40;
 if(spP){spP.then(()=>{const w=Math.max(700,minMs-(Date.now()-spAt));if(my===tok&&auto&&$('story').classList.contains('on')&&!$('story').classList.contains('choosing'))at=setTimeout(()=>{at=null;adv()},w)});return}
 const ms=1400+full.length*45;b.style.setProperty('--t',ms+'ms');void b.offsetWidth;b.classList.remove('wait');
 at=setTimeout(()=>{at=null;if(auto&&$('story').classList.contains('on')&&!$('story').classList.contains('choosing'))adv()},ms)}
function type(t){clearInterval(tw);clearTimeout(at);full=t;const el=$('stxt');$('sauto').classList.add('wait');if(RM){el.textContent=t;tw=null;schedule();return}let i=0;el.textContent='';tw=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(tw);tw=null;schedule()}},32)}
function adv(){
 clearTimeout(at);at=null;
 if(tw){clearInterval(tw);tw=null;$('stxt').textContent=full;schedule();return}
 if(!sq.length){hush();tok++;$('story').classList.remove('on');const f=sdone;sdone=null;f&&f();setTimeout(syncMusic,0);return}
 const[a,b,fx]=sq.shift(),F=FX[fx]||FX.end,st=$('stage');
 st.className=F[0];st.innerHTML=(stitle?`<div id="stitle">${esc(stitle)}</div>`:'')+F[1]();stitle='';
 if(fx==='curse'||fx==='bossdie'){st.classList.add('flash')}
 if(fx==='quake'||fx==='curse'||fx==='boss'||fx==='midin'){const s=$('screen');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake')}
 curFx=fx;$('sspk').textContent=a;spAt=Date.now();if(fx!=='title'){say(a,b);type(b)}else{spP=null;clearInterval(tw);tw=null;full=b;$('stxt').textContent=b}
 const ch=sq.length===0&&sdone&&sdone.choices;
 $('story').classList.toggle('choosing',!!ch);
 $('sskip').style.display=ch?'none':'';
 $('snext').style.display=ch?'none':'';
 document.querySelectorAll('.sbtns .ch').forEach(x=>x.remove());
 if(ch){ch.forEach((c,k)=>{const bt=document.createElement('button');bt.type='button';bt.className='ch';bt.textContent=c.t;bt.disabled=!!c.off;bt.onclick=ev=>{ev.stopPropagation();sdone=null;$('story').classList.remove('on','choosing');document.querySelectorAll('.sbtns .ch').forEach(x=>x.remove());$('sskip').style.display='';$('snext').style.display='';c.f()};$('story').querySelector('.sbtns').append(bt)})}
 else $('snext').textContent=sq.length?'다음 ▶':'계속 ▶';
}
$('story').addEventListener('click',e=>{if(e.target.id==='sauto'){auto=!auto;try{localStorage.setItem('lazyrpgAuto',auto?'1':'0')}catch(_){}autoUI();if(!tw)schedule();return}if($('story').classList.contains('choosing')){if(tw){clearInterval(tw);tw=null;$('stxt').textContent=full}return}if(e.target.id==='sskip'){clearInterval(tw);tw=null;sq=sdone&&sdone.choices?sq.slice(-1):[];adv()}else adv()});
function load(){try{const d=JSON.parse(localStorage.getItem('lazyrpg1'));if(d&&d.mons)return d}catch(e){}return null}
function save(){try{localStorage.setItem('lazyrpg1',JSON.stringify(S))}catch(e){}}

function monSVG(m){
 const c=m.c,o='stroke="#2b1a12" stroke-width="4"';
 const M='stroke="#2b1a12" stroke-width="4" stroke-linecap="round" fill="none"';
 const eyes=`<g class="f f-n"><g class="eb2"><circle cx="40" cy="55" r="5" fill="#2b1a12"/><circle cx="62" cy="55" r="5" fill="#2b1a12"/></g><path d="M36 44l10 4M66 44l-10 4" ${M}/>${m.s==='dragon'?'':`<path d="M42 70q9-7 18 0" ${M}/>`}</g>
 <g class="f f-hurt"><path d="M34 50l9 5-9 5M68 50l-9 5 9 5" ${M}/><ellipse cx="51" cy="71" rx="6" ry="5" fill="#7a2b1f" stroke="#2b1a12" stroke-width="3"/><path d="M30 60q-2 6 2 8" stroke="#8ad7ff" stroke-width="3" fill="none"/></g>
 <g class="f f-grin"><path d="M33 43l13 7M69 43l-13 7" ${M}/><circle cx="40" cy="56" r="5.5" fill="#ff4d4d" stroke="#2b1a12" stroke-width="2.5"/><circle cx="62" cy="56" r="5.5" fill="#ff4d4d" stroke="#2b1a12" stroke-width="2.5"/><path d="M37 65q14 14 28 0z" fill="#fff" stroke="#2b1a12" stroke-width="3" stroke-linejoin="round"/><path d="M44 66l2 5M51 67v6M58 66l-2 5" stroke="#2b1a12" stroke-width="2"/></g>
 <g class="f f-low"><path d="M33 50l11-5M69 50l-11-5" ${M}/><circle cx="40" cy="57" r="4" fill="#2b1a12"/><circle cx="62" cy="57" r="4" fill="#2b1a12"/><path d="M39 72q3-4 6 0t6 0t6 0t6 0" ${M}/><path d="M80 36q-5 7 0 10q5-3 0-10z" fill="#8ad7ff" stroke="#2b1a12" stroke-width="2"/></g>`;
 const mouth='';
 const body={
  slime:`<path d="M12 96q0-60 39-60t39 60z" fill="${c}" ${o}/><circle cx="30" cy="50" r="5" fill="#fff8"/>`,
  ghost:`<path d="M18 98V50q0-34 33-34t33 34v48l-11-8-11 8-11-8-11 8-11-8z" fill="${c}" ${o}/><path d="M18 76h66" stroke="#ffb3c6" stroke-width="8"/>`,
  dragon:`<path d="M30 30l-8-20 18 12M72 30l8-20-18 12" fill="#ffcf33" ${o}/><path d="M14 98q-4-70 37-70t37 70z" fill="${c}" ${o}/><path d="M86 80q14 0 12-18" fill="none" ${o}/><path d="M38 76l4 8 4-8 4 8 4-8 4 8 4-8" fill="#fff" stroke="#2b1a12" stroke-width="2"/>`,
  golem:`<rect x="16" y="26" width="70" height="72" rx="8" fill="${c}" ${o}/><path d="M24 40h12M66 88h12M30 84l8-6" stroke="#2b1a12" stroke-width="3"/>`,
  boss:`<path d="M10 100q0-74 41-74t41 74z" fill="${c}" ${o}/><path d="M28 30l6-22 10 14 7-18 7 18 10-14 6 22z" fill="#ffcf33" ${o}/><path d="M4 70q8-20 18-16M98 70q-8-20-18-16" fill="none" ${o}/><circle cx="51" cy="86" r="5" fill="#ff4d4d"/>`,
  phone:`<rect x="22" y="8" width="58" height="92" rx="10" fill="${c}" ${o}/><rect x="28" y="18" width="46" height="66" rx="4" fill="#8ad7ff"/><circle cx="51" cy="92" r="3" fill="#fff"/><circle cx="74" cy="12" r="9" fill="#ff4d4d" ${o}/>`,
  goblin:`<path d="M18 50l-16-14 22 4M84 50l16-14-22 4" fill="${c}" ${o}/><ellipse cx="51" cy="66" rx="34" ry="32" fill="${c}" ${o}/>`,
 }[m.s]||'';
 const crown=m.mid?`<path d="M36 14l4-12 7 8 4-10 4 10 7-8 4 12z" fill="#ffcf33" stroke="#2b1a12" stroke-width="3"/>`:'';
 return `<svg viewBox="0 -4 102 108" aria-hidden="true" data-face="n">${body}${eyes}${crown}</svg>`;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function cur(){return S.mons[S.i]}
function next(){const k=S.mons.findIndex(m=>!m.done);S.i=k<0?-1:k}
const UPS=[
 {k:'atk',n:'무기 강화',d:l=>`공격력 +15% (지금 +${l*15}%)${l===0?' · 철검 획득':l===2?' · 황금검 획득':l===4?' · 전설의 검 획득':''}`,c:l=>Math.round(30*1.75**l)},
 {k:'hp',n:'체력 단련',d:l=>`최대 의욕 +20 (지금 +${l*20})`,c:l=>Math.round(25*1.75**l)},
 {k:'def',n:'갑옷 강화',d:l=>`받는 피해 -8% (지금 -${l*8}%)`,c:l=>Math.round(30*1.75**l)},
 {k:'crit',n:'집중력 수련',d:l=>`치명타 확률 +6% (지금 ${15+l*6}%)`,c:l=>Math.round(35*1.75**l)},
 {k:'heal',n:'간식 연구',d:l=>`초코바·드링크 회복량 +10 (지금 +${l*10})`,c:l=>Math.round(20*1.75**l)},
];
const BGS={
 field:['들판',`<i class="wall" style="background:#bfe6ff"></i><i class="sun" style="top:8%;left:6%"></i><i class="cloud" style="top:12%;right:12%"></i><i class="cloud" style="top:24%;right:40%;transform:scale(.7)"></i><i class="fl" style="background:#8fd16a"></i>`],
 bedroom:['침실',`<i class="wall" style="background:repeating-linear-gradient(90deg,#f6d7c3 0 28px,#f1c9b2 28px 56px)"></i><i class="win" style="left:8%;top:10%;width:20%;height:32%"></i><i style="right:10%;top:12%;width:12%;height:22%;background:#ffcf33;border:5px solid #8a5a3b;border-radius:4px"></i><i class="fl" style="background:#c89466"></i><i style="left:30%;right:30%;bottom:6%;height:12%;background:#ff8fab;border-radius:50%;opacity:.8"></i>`],
 bath:['욕실',`<i class="wall" style="background:#e3f4fb;background-image:linear-gradient(#9ccbe055 2px,transparent 2px),linear-gradient(90deg,#9ccbe055 2px,transparent 2px);background-size:30px 30px"></i><i style="left:40%;top:8%;width:20%;height:34%;background:#cfefff;border:6px solid #b8c4d0;border-radius:50%"></i><i style="right:8%;top:20%;width:8%;height:26%;background:#ff8fab;border-radius:4px"></i><i class="fl" style="background:#9ccbe0;background-image:linear-gradient(90deg,#7fb3cc 2px,transparent 2px);background-size:40px 100%"></i>`],
 night:['한밤중 방',`<i class="wall" style="background:#1f2340"></i><i class="win" style="left:10%;top:10%;width:22%;height:34%;background:#0e1430;border-color:#3a3f66"></i><i style="left:14%;top:14%;width:28px;height:28px;border-radius:50%;background:#ffe9a8;box-shadow:0 0 20px #ffe9a8"></i><i style="right:10%;bottom:20%;width:40%;height:50%;background:radial-gradient(#8ad7ff44,transparent 70%)"></i><i class="fl" style="background:#2c2f52"></i>`],
 study:['교실',`<i class="wall" style="background:#e9e0c8"></i><i style="left:18%;right:18%;top:8%;height:40%;background:#2f5a3a;border:7px solid #8a5a3b;border-radius:4px"></i><i style="left:24%;top:14%;color:#fff;font:400 clamp(16px,3vw,26px) 'Black Han Sans';opacity:.85">숙제 30문제!!</i><i style="left:24%;top:30%;width:30%;height:3px;background:#fff8"></i><i style="right:6%;top:10%;width:40px;height:40px;border-radius:50%;background:#fff;border:4px solid #2b1a12"></i><i class="fl" style="background:#b08a5e"></i>`],
 messy:['어질러진 방',`<i class="wall" style="background:#f3e1ff"></i><i class="win" style="right:10%;top:10%;width:18%;height:30%"></i><i class="fl" style="background:#c9a37a"></i><i style="left:2%;bottom:18%;width:20%;height:16%;background:#3fa9ff;border-radius:50% 50% 10px 10px;border:4px solid #2b1a12"></i><i style="left:8%;bottom:26%;width:14%;height:12%;background:#ff7a59;border-radius:50% 50% 10px 10px;border:4px solid #2b1a12"></i><i style="right:3%;bottom:18%;width:16%;height:14%;background:#ffcf33;border-radius:50% 50% 10px 10px;border:4px solid #2b1a12"></i>`],
 kitchen:['부엌',`<i class="wall" style="background:#fff1d6"></i><i style="left:0;right:0;top:0;height:26%;background:repeating-linear-gradient(90deg,#d98c5f 0 22%,#c47a4f 22% 23%)"></i><i style="left:0;right:0;top:44%;height:10%;background:repeating-linear-gradient(90deg,#fff 0 24px,#cfe8f0 24px 26px)"></i><i style="left:0;right:0;top:54%;height:16%;background:#e0e0e0;border-top:5px solid #9aa5b1"></i><i class="fl" style="background:repeating-conic-gradient(#fff 0 25%,#d6dde3 0 50%) 0 0/40px 40px"></i>`],
 city:['출근길',`<i class="wall" style="background:#c9d3de"></i><i class="bld" style="left:4%;width:16%;height:46%"></i><i class="bld" style="left:22%;width:12%;height:60%"></i><i class="bld" style="left:60%;width:14%;height:52%"></i><i class="bld" style="left:78%;width:18%;height:40%"></i><i class="fl" style="background:#8a8f99;background-image:linear-gradient(90deg,#fff 0 40px,transparent 40px 80px);background-size:80px 6px;background-repeat:repeat-x;background-position:0 55%"></i>`],
 library:['밤의 도서관',`<i class="wall" style="background:#3b2a4a"></i><i class="shelf" style="left:4%;top:8%;width:26%;height:58%"></i><i class="shelf" style="right:4%;top:8%;width:26%;height:58%"></i><i style="left:46%;top:16%;width:10px;height:30px;background:#fff4e0;box-shadow:0 0 30px 14px #ffcf3355"></i><i class="fl" style="background:#5a3f2e"></i>`],
 store:['24시 편의점',`<i class="wall" style="background:#e6fff2"></i><i style="left:30%;right:30%;top:17%;height:12%;background:#2f9e6a;color:#fff;display:grid;place-items:center;font:400 clamp(14px,2.6vw,22px) 'Black Han Sans';border-radius:6px">24시</i><i class="shelf" style="left:4%;top:26%;width:30%;height:40%"></i><i class="shelf" style="right:4%;top:26%;width:30%;height:40%"></i><i class="fl" style="background:#cfd8dc"></i>`],
 castle:['마왕성',`<i class="wall" style="background:#2a1f33"></i><i style="right:12%;top:8%;width:50px;height:50px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 30px #ff4d4d88"></i><i style="left:6%;bottom:28%;width:22%;height:50%;background:#16101c;clip-path:polygon(0 100%,0 20%,15% 20%,15% 0,30% 0,30% 20%,70% 20%,70% 0,85% 0,85% 20%,100% 20%,100% 100%)"></i><i style="right:4%;bottom:28%;width:18%;height:38%;background:#16101c;clip-path:polygon(0 100%,0 15%,50% 0,100% 15%,100% 100%)"></i><i class="wall bolt" style="background:#fff"></i><i class="fl" style="background:#3a2f45"></i>`],
};
const BGBY={'이불 밖은 위험해':'bedroom','세수 슬라임':'bath','숙제 드래곤':'study','방청소 골렘':'messy','설거지 고블린':'kitchen','스마트폰 요괴':'night','월요병 거인':'city','시험기간 리치':'library','배고픔 하마':'store','귀찮음 마왕':'castle'};
function setBg(m){const k=m?(BGBY[m.n]||'field'):'field',bg=$('bg');if(bg.dataset.k===k)return;
 const go=()=>{bg.dataset.k=k;bg.innerHTML=BGS[k][1];$('place').textContent='장소: '+BGS[k][0];bg.classList.remove('out')};
 if(!bg.dataset.k||RM)go();else{bg.classList.add('out');setTimeout(go,450)}}
const MAXUP=5;
const WPN={
 1:'<rect x="76" y="34" width="9" height="56" rx="4" fill="#a87447" stroke="#2b1a12" stroke-width="3" transform="rotate(8 80 84)"/><path d="M78 44l4 2M79 58l4 2" stroke="#6b4426" stroke-width="2"/>',
 2:'<g transform="rotate(8 80 84)"><path d="M76 74V26l4-8 4 8v48z" fill="#eef2f5" stroke="#2b1a12" stroke-width="3"/><path d="M80 24v48" stroke="#b8c4d0" stroke-width="2"/><rect x="68" y="73" width="24" height="6" rx="3" fill="#8a96a3" stroke="#2b1a12" stroke-width="3"/><rect x="77" y="78" width="6" height="14" rx="2" fill="#6b4426" stroke="#2b1a12" stroke-width="2"/></g>',
 3:'<g transform="rotate(8 80 84)"><path d="M75 74V20l5-10 5 10v54z" fill="#ffe27a" stroke="#2b1a12" stroke-width="3"/><path d="M80 16v56" stroke="#fff6" stroke-width="2"/><path d="M64 72h32l-4 7H68z" fill="#ffcf33" stroke="#2b1a12" stroke-width="3"/><circle cx="80" cy="75" r="3" fill="#ff4d4d"/><rect x="77" y="79" width="6" height="13" rx="2" fill="#7a2b1f" stroke="#2b1a12" stroke-width="2"/></g>',
 4:'<g transform="rotate(8 80 84)" class="glowing"><path d="M74 74V14l6-12 6 12v60z" fill="#7df9ff" stroke="#2b1a12" stroke-width="3"/><path d="M80 8v64" stroke="#fff" stroke-width="3"/><path d="M60 70q20 10 40 0l-4 9H64z" fill="#b197fc" stroke="#2b1a12" stroke-width="3"/><circle cx="80" cy="75" r="4" fill="#ffcf33"/><rect x="77" y="79" width="6" height="13" rx="2" fill="#3b3f5c" stroke="#2b1a12" stroke-width="2"/></g>',
};
const WNAME={1:'나무 막대기',2:'철검',3:'황금검',4:'전설의 검'};
const atkMul=()=>(1+S.lv*.06)*(1+(S.up?.atk||0)*.15);
let ac=null,sfxOn=true;try{sfxOn=localStorage.getItem('lazyrpgSfx')!=='0'}catch(e){}
let master=null;
function OUT(){if(master&&master.context===ac)return master;const c=ac.createDynamicsCompressor();c.threshold.value=-12;c.knee.value=6;c.ratio.value=12;c.attack.value=.003;c.release.value=.25;
 master=ac.createGain();master.gain.value=.8;master.connect(c).connect(ac.destination);return master}
function tone(f,t0,d,type='triangle',v=.18,f2){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.01);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g).connect(OUT());o.start(t0);o.stop(t0+d+.05)}
const BGM={on:false,g:null,tm:null,next:0,step:0,cur:'',base:.5};let talking=false;
function duck(on){talking=on;if(!BGM.on||!BGM.g)return;try{const t=ac.currentTime;BGM.g.gain.cancelScheduledValues(t);BGM.g.gain.setTargetAtTime(BGM.base*(on?.35:1),t,.15)}catch(e){}}
const TRACKS={
 title:{e:.25,lead:'square',lv:.05,mel:[76,0,79,0,84,83,81,79, 81,0,76,0,72,74,76,0, 77,0,81,0,84,0,81,77, 79,0,74,0,71,74,79,0, 76,79,84,79,76,0,72,0, 81,79,76,74,72,0,69,0, 77,76,74,72,77,0,81,0, 79,0,83,0,86,0,0,0],root:[48,45,41,43,48,45,41,43],drum:'soft'},
 battle:{e:.165,lead:'square',lv:.045,mel:[69,72,76,72,81,76,72,76, 69,72,76,79,77,76,74,72, 65,69,72,69,77,72,69,72, 67,71,74,71,79,74,71,74, 81,0,79,0,76,0,72,74, 76,0,72,0,69,71,72,74, 77,76,74,72,74,76,77,79, 80,0,76,0,71,0,68,71],root:[45,45,41,43,45,45,41,40],drum:'drive'},
 boss:{e:.19,lead:'sawtooth',lv:.035,mel:[62,0,65,0,69,0,74,72, 70,69,67,65,64,65,67,69, 70,0,74,0,77,0,74,70, 72,0,76,0,79,0,76,72, 74,74,0,74,77,76,74,72, 70,69,67,65,62,0,65,67, 70,72,74,77,74,72,70,67, 69,0,73,0,76,0,73,69],root:[38,38,34,36,38,38,34,33],drum:'heavy'},
};
const hz=n=>440*2**((n-69)/12);
function bnote(f,t,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(BGM.g);o.start(t);o.stop(t+d+.05)}
function bhat(t,v){ensureNz();const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f).connect(g).connect(BGM.g);s.start(t);s.stop(t+.06)}
function bsnare(t,v){ensureNz();const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;f.type='bandpass';f.frequency.value=1800;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);s.connect(f).connect(g).connect(BGM.g);s.start(t);s.stop(t+.15)}
function bkick(t,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(BGM.g);o.start(t);o.stop(t+.16)}
function bgmTick(){const T=TRACKS[BGM.cur];if(!T||!ac||ac.state!=='running')return;const e=T.e;if(BGM.next<ac.currentTime-.05)BGM.next=ac.currentTime+.06;while(BGM.next<ac.currentTime+.3){const i=BGM.step%64,t=BGM.next,bar=Math.floor(i/8),k=i%8;
  if(T.mel[i])bnote(hz(T.mel[i]),t,e*1.6,T.lead,T.lv);
  bnote(hz(T.root[bar]+(k%2?12:0)),t,e*.9,T.drum==='heavy'?'sawtooth':'triangle',T.drum==='heavy'?.07:.16);
  if(T.drum==='soft'){if(k%4===0)bkick(t,.25);if(k%2)bhat(t,.05)}
  else if(T.drum==='drive'){if(k%2===0)bkick(t,.3);if(k===2||k===6)bsnare(t,.18);bhat(t,k%2?.06:.03)}
  else{if(k===0||k===3||k===4)bkick(t,.4);if(k===2||k===6)bsnare(t,.22);if(k%2)bhat(t,.04)}
  BGM.next+=e;BGM.step++}}
function startBgm(name='title'){if(!sfxOn)return;if(BGM.on&&BGM.cur===name)return;if(BGM.on)stopBgm(.5);BGM.cur=name;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume();
 BGM.g=ac.createGain();BGM.g.gain.setValueAtTime(0,ac.currentTime);BGM.base=name==='title'?.55:.45;BGM.g.gain.linearRampToValueAtTime(BGM.base*(talking?.35:1),ac.currentTime+.8);BGM.g.connect(OUT());
 BGM.on=true;BGM.step=0;BGM.next=ac.currentTime+.1;bgmTick();BGM.tm=setInterval(bgmTick,100)}catch(e){}}
function syncMusic(){if(!sfxOn||wantBgm)return;try{if(!ac||ac.state!=='running')return}catch(e){return}const m=S&&cur();if($('story').classList.contains('on')||!m){stopBgm(.8);return}startBgm(m.mid||m.boss?'boss':'battle')}
function stopBgm(f=1.2){if(!BGM.on)return;BGM.on=false;BGM.cur='';clearInterval(BGM.tm);try{const g=BGM.g;g.gain.cancelScheduledValues(ac.currentTime);g.gain.setValueAtTime(g.gain.value,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+f);setTimeout(()=>g.disconnect(),f*1000+200)}catch(e){}}
let wantBgm=false;
document.addEventListener('visibilitychange',()=>{if(!ac)return;try{if(document.hidden){ac.suspend()}else if(sfxOn){ac.resume().then(()=>{BGM.next=ac.currentTime+.06;syncMusic()})}}catch(e){}});
const gest=()=>{try{if(ac&&ac.state!=='running'&&sfxOn)ac.resume()}catch(e){}if(wantBgm)startBgm('title');else{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume().then(syncMusic)}catch(e){}}};
addEventListener('pointerdown',gest,true);addEventListener('keydown',gest,true);
function intro(lines,done){wantBgm=true;scene(lines,'',()=>{wantBgm=false;stopBgm();done&&done()});try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='running')startBgm('title')}catch(e){}}
function sfx(k){if(!sfxOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume();const t=ac.currentTime;
 if(k==='up'){tone(220,t,.25,'sawtooth',.06,880);[523,659,784,1047].forEach((f,i)=>tone(f,t+.08+i*.07,.35));[1568,2093,2637].forEach((f,i)=>tone(f,t+.4+i*.05,.25,'sine',.08))}
 if(k==='tier'){[523,659,784].forEach((f,i)=>tone(f,t+i*.1,.3,'square',.07));tone(1047,t+.32,.9,'triangle',.2);tone(1319,t+.32,.9,'sine',.1);[2093,2637,3136,2637].forEach((f,i)=>tone(f,t+.5+i*.06,.2,'sine',.06))}
 if(k==='coin'){tone(1319,t,.12,'square',.07);tone(1760,t+.08,.3,'square',.07)}
 if(k==='item'){tone(660,t,.15,'triangle',.12,990);tone(1320,t+.1,.2,'sine',.08)}
 if(k==='max'){[392,523,659,784,1047].forEach((f,i)=>tone(f,t+i*.09,.4,'square',.06));tone(1568,t+.5,1.2,'triangle',.18)}
 }catch(e){}}
function upFX(title,sub,big){const sc=$('screen'),h=$('hsvg').getBoundingClientRect(),r=sc.getBoundingClientRect();
 const b=document.createElement('div');b.className='burst';b.style.left=(h.left-r.left+h.width/2)+'px';b.style.top=(h.top-r.top+h.height/2)+'px';
 let html='<i class="ring"></i><i class="ring r2"></i>';const n=big?18:12;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=(big?110:80)+Math.random()*40;html+=`<i class="pt" style="--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;animation-delay:${Math.random()*.15}s;${i%3?'':'background:#fff'}"></i>`}
 b.innerHTML=html;sc.append(b);
 const t=document.createElement('div');t.className='uptxt';t.textContent=title;if(sub){const sm=document.createElement('small');sm.textContent=sub;t.append(sm)}sc.append(t);
 anim($('hero'),'powered');if(big)anim(sc,'upflash');
 setTimeout(()=>{b.remove();t.remove()},1700)}
function buy(k){const u=UPS.find(x=>x.k===k),l=S.up[k]||0,c=u.c(l);if(busy()||l>=MAXUP||S.gold<c)return;
 S.gold-=c;S.up[k]=l+1;if(k==='hp'){S.max+=20;S.hp+=20}
 S.log=`${u.n} 완료! (Lv.${l+1})\n${u.d(l+1)}`;anim($('hsvg'),'jump');render();
 const L=l+1,tier=k==='atk'&&(L===1||L===3||L===5);
 const sub=tier?`${WNAME[L>=5?4:L>=3?3:2]} 획득!`:L>=MAXUP?'최대 강화 달성!':u.d(L).split(' (')[0];
 upFX(`${u.n} +${L}`,sub,tier||L>=MAXUP);sfx(tier?'tier':L>=MAXUP?'max':'up')}
const faceT={h:null,m:null};
function baseFace(w){if(w==='h'){if(S.guard)return'grd';return S.hp<S.max*.3?'low':'n'}const m=cur();if(!m)return'n';if(m.charging)return'grin';return m.cur<m.hp*.3?'low':'n'}
function face(w){const t=faceT[w];return t&&t.u>Date.now()?t.f:baseFace(w)}
function applyFaces(){$('hsvg').dataset.face=face('h');const ms=$('msvg').querySelector('svg');if(ms)ms.dataset.face=face('m')}
function tempFace(w,f,ms){faceT[w]={f,u:Date.now()+ms};applyFaces();setTimeout(applyFaces,ms+30)}
function render(){
 {const ua=S.up.atk||0;$('hname').textContent=`용사 Lv.${S.lv} · ${WNAME[ua>=5?4:ua>=3?3:ua>=1?2:1]}`}
 $('hhp').style.width=Math.max(0,S.hp/S.max*100)+'%';
 $('hxp').style.width=(S.xp/need()*100)+'%';
 $('kills').textContent=`처치한 귀찮음 ${S.kills}`;
 $('coin').textContent=`코인 ${S.gold}`;$('upn').hidden=!UPS.some(u=>(S.up[u.k]||0)<MAXUP&&S.gold>=u.c(S.up[u.k]||0));$('coin2').textContent=S.gold;
 $('ups').innerHTML=UPS.map(u=>{const l=S.up[u.k]||0,mx=l>=MAXUP,c=u.c(l);return `<button type="button" data-k="${u.k}" ${mx||S.gold<c||lock?'disabled':''}><b><kbd>${UPS.indexOf(u)+1}</kbd>${u.n}<span class="lvp">${[0,1,2,3,4].map(i=>`<i class="${i<l?'f':''}"></i>`).join('')}</span></b><small>${u.d(l)}</small><br><small>${mx?'최대 강화!':`코인 ${c}`}</small></button>`}).join('');
 const ua=S.up.atk||0,ud=S.up.def||0;
 const wt=ua>=5?4:ua>=3?3:ua>=1?2:1;if($('wpn').dataset.t!=wt){$('wpn').dataset.t=wt;$('wpn').innerHTML=WPN[wt]}
 $('shd').style.display=ud>=1?'':'none';
 $('armor').setAttribute('fill',ud>=3?'#b8c4d0':'#3fa9ff');$('helm').style.display=ud>=1?'':'none';
 $('chg').textContent=`필살기 · 충전 ${Math.min(S.charge,3)}/3`;
 const m=cur(),end=!m;setBg(m);
 $('mon').style.visibility=end?'hidden':'visible';
 if(m){$('mname').textContent=(m.mid?'[보스] ':m.boss?'[최종 보스] ':'')+m.n;$('msvg').style.transform=m.mid||m.boss?'scale(1.15)':'';$('mhp').style.width=Math.max(0,m.cur/m.hp*100)+'%';$('msvg').innerHTML=monSVG(m)}
 const L=busy()||end;
 $('a1').disabled=L;$('a2').disabled=L||S.charge<3;$('a4').disabled=L||!!(m&&(m.boss||m.mid));$('a5').disabled=L;
 $('warn').classList.toggle('on',!!(m&&m.charging));$('mon').classList.toggle('charging',!!(m&&m.charging));$('hero').classList.toggle('guard',!!S.guard);
 if(!lock){$('turn').textContent='용사의 턴';$('turn').classList.remove('mt')}
 let got=[];try{got=JSON.parse(localStorage.getItem('lazyrpgEnd'))||[]}catch(e){}
 $('endn').textContent=`${got.length}/6`;
 $('ends').innerHTML=Object.entries(ENDS).map(([k,v])=>got.includes(k)?`<span class="got">${v.name}</span>`:`<span>??? · ${v.hint}</span>`).join('');
 $('list').innerHTML=S.mons.map((x,k)=>`<div class="${x.done?'done':k===S.i?'now':''}"><span>${esc(x.n)}</span><span>${x.done?'처치!':'HP '+x.cur}</span></div>`).join('');
 $('msg').textContent=S.log;$('msg').scrollTop=$('msg').scrollHeight;drawBag();
 applyFaces();save();setTimeout(syncMusic,0);
}
const need=()=>40+S.lv*20;
function pop(el,txt){const r=el.getBoundingClientRect(),sr=$('screen').getBoundingClientRect(),d=document.createElement('div');d.className='dmg';d.textContent=txt;d.style.left=(r.left-sr.left+r.width/2-20)+'px';d.style.top=(r.top-sr.top+20)+'px';$('screen').append(d);setTimeout(()=>d.remove(),900)}
function anim(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
let lock=false;
const IC=(b)=>`<svg viewBox="0 0 40 40" aria-hidden="true">${b}</svg>`,SK='stroke="#2b1a12" stroke-width="2.5"';
const ITEMS={
 bar:{n:'초코바',p:12,d:'의욕 +25',ic:IC(`<rect x="6" y="14" width="28" height="12" rx="3" fill="#8a5a3b" ${SK}/><rect x="6" y="14" width="12" height="12" rx="3" fill="#ff4d4d" ${SK}/>`),use:l=>heal(l,25,'초코바')},
 drink:{n:'에너지 드링크',p:30,d:'의욕 +55',ic:IC(`<rect x="12" y="6" width="16" height="28" rx="4" fill="#3fa9ff" ${SK}/><path d="M17 14l5 0-3 6h4l-6 8 2-6h-3z" fill="#ffcf33"/>`),use:l=>heal(l,55,'에너지 드링크')},
 coffee:{n:'아이스 커피',p:25,d:'필살기 게이지 가득',ic:IC(`<path d="M10 10h20l-3 24H13z" fill="#c89466" ${SK}/><rect x="9" y="7" width="22" height="5" rx="2" fill="#fff" ${SK}/><path d="M22 2l-2 10" stroke="#ff4d4d" stroke-width="3"/>`),use:l=>{S.charge=3;l.push('아이스 커피를 원샷! 필살기 준비 완료!')}},
 bomb:{n:'알람시계 폭탄',p:35,d:'적에게 45 피해',ic:IC(`<circle cx="20" cy="22" r="13" fill="#ff7a59" ${SK}/><circle cx="20" cy="22" r="8" fill="#fff"/><path d="M20 22V17M20 22h4" stroke="#2b1a12" stroke-width="2"/><circle cx="9" cy="9" r="4" fill="#ffcf33" ${SK}/><circle cx="31" cy="9" r="4" fill="#ffcf33" ${SK}/>`),use:l=>{l.push('알람시계 폭탄을 던졌다! 따르르릉 쾅!');hitMon(l,45,false)}},
 blanket:{n:'방탄 이불',p:30,d:'3번 공격 피해 절반',ic:IC(`<path d="M6 12q14-6 28 0v18q-14 6-28 0z" fill="#ff8fab" ${SK}/><path d="M6 20q14-6 28 0" stroke="#2b1a12" stroke-width="2" fill="none"/>`),use:l=>{S.shieldT=3;l.push('방탄 이불을 둘렀다! 포근하고 단단하다. (3번 피해 절반)')}},
 charm:{n:'행운의 부적',p:20,d:'다음 공격 치명타 확정',ic:IC(`<rect x="11" y="6" width="18" height="28" rx="3" fill="#ffe27a" ${SK}/><path d="M15 14h10M15 20h10M20 24v6" stroke="#d9432b" stroke-width="2.5"/>`),use:l=>{S.luck=true;l.push('행운의 부적을 꼭 쥐었다. 다음 공격은 무조건 치명타!')}},
 phones:{n:'노이즈캔슬링 이어폰',p:25,d:'강공격 취소, 적 1턴 멍',ic:IC(`<path d="M8 24v-6a12 12 0 0124 0v6" fill="none" ${SK}/><rect x="5" y="22" width="8" height="12" rx="3" fill="#b197fc" ${SK}/><rect x="27" y="22" width="8" height="12" rx="3" fill="#b197fc" ${SK}/>`),use:l=>{const m=cur();if(m)m.charging=false;S.skipEnemy=true;l.push(`이어폰을 꼈다! ${m?m.n:'몬스터'}의 말이 하나도 안 들린다. (적 1턴 멍)`)}},
 note:{n:'요약 노트',p:40,d:'적 체력 25% 깎기',ic:IC(`<rect x="8" y="5" width="24" height="30" rx="3" fill="#fff" ${SK}/><path d="M13 13h14M13 19h14M13 25h9" stroke="#3fa9ff" stroke-width="2.5"/>`),use:l=>{const m=cur();l.push('요약 노트로 핵심만 쏙쏙! 일이 확 줄었다.');hitMon(l,Math.max(1,Math.round(m.cur*.25)),false)}},
};
const BAGMAX=8;
function hasFood(){return S.bag.some(k=>k==='bar'||k==='drink')}
function heal(l,v,nm){setTimeout(()=>tempFace('h','win',900),50);const h=Math.min(S.max-S.hp,v+(S.up.heal||0)*10);S.hp+=h;pop($('hsvg'),'+'+h);l.push(`${nm}을(를) 먹었다! 의욕 +${h}`)}
const busy=()=>lock||$('story').classList.contains('on')||$('mer').classList.contains('on');
function useItem(i){const k=S.bag[i],it=ITEMS[k];if(!it||busy()||!cur())return;
 if((k==='bar'||k==='drink')&&S.hp>=S.max){$('itip').textContent='의욕이 이미 가득 찼어요.';return}
 turn(l=>{S.bag.splice(i,1);it.use(l);sfx('item')});if(!S.bag.length)setTab('act')}
function drawBag(){$('bagn').textContent=`${S.bag.length}/${BAGMAX}`;
 let h=S.bag.map((k,i)=>{const it=ITEMS[k];return it?`<button type="button" data-i="${i}" title="${it.n}: ${it.d}" ${busy()||!cur()?'disabled':''}>${it.ic}<small><kbd>${i+1}</kbd>${it.n}</small></button>`:''}).join('');
 for(let i=S.bag.length;i<BAGMAX;i++)h+='<span class="empty"></span>';$('bag').innerHTML=h}
let stock=[];
const MSAY=['어서오라옹~ 귀찮음 퇴치에 필요한 건 다 있다옹.','오늘의 특가다옹! 놓치면 내일 후회한다옹~','배낭 꽉 찼으면 못 산다옹. 냥냥.'];
function openMer(){if(!cur())return;const ks=Object.keys(ITEMS).sort(()=>Math.random()-.5);stock=ks.slice(0,3).map(k=>({k,sold:false}));
 $('msay').textContent=pick(MSAY);drawMer();$('mer').classList.add('on');say('떠돌이 상인',$('msay').textContent);render()}
function drawMer(){$('wares').innerHTML=stock.map((w,i)=>{const it=ITEMS[w.k];return `<button type="button" data-w="${i}" ${w.sold||S.gold<it.p||S.bag.length>=BAGMAX?'disabled':''}>${it.ic}<b style="font-weight:400">${it.n}</b><small>${it.d}</small><small>${w.sold?'판매 완료':'코인 '+it.p}</small></button>`}).join('')}
$('wares').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const w=stock[+b.dataset.w],it=ITEMS[w.k];
 if(w.sold||S.gold<it.p||S.bag.length>=BAGMAX)return;S.gold-=it.p;S.bag.push(w.k);w.sold=true;
 $('msay').textContent=pick([`${it.n}, 좋은 선택이다옹!`,'고맙다옹~ 또 오라옹!','냥! 잘 쓰라옹.']);sfx('coin');drawMer();render()});
$('mbye').onclick=()=>{$('mer').classList.remove('on');hush();S.log+='\n\n상인 냥이: "다음에 또 보자옹~"';render()};
$('bag').addEventListener('click',e=>{const b=e.target.closest('button');if(b)useItem(+b.dataset.i)});
$('bag').addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b)$('itip').textContent=b.title});
function turn(fn){if(busy())return;lock=true;const lines=[];fn(lines);S.log=lines.join('\n');render();
 const m=cur();
 if(m&&m.cur>0&&!S.skipEnemy){
  setTimeout(()=>{$('turn').textContent=`${m.n}의 턴!`;$('turn').classList.add('mt');S.log+='\n\n— 몬스터의 턴 —';$('msg').textContent=S.log;$('msg').scrollTop=$('msg').scrollHeight},500);
  setTimeout(()=>{enemy(m);lock=false;S.guard=false;render()},1300)}
 else{S.skipEnemy=false;lock=false;render()}}
function enemy(m){
 if(m.sp&&!m.charging&&Math.random()<.3){anim($('msvg'),'lunge-l');let t=`${m.n}의 ${m.spl}`;
  if(m.sp==='drain'){S.charge=0;const d=rnd(4,7);S.hp-=d;pop($('hsvg'),'-'+d);hurtFX(m,false);t+=` · 의욕 -${d}`}
  if(m.sp==='heal'){const h=Math.round(m.hp*.15);m.cur=Math.min(m.hp,m.cur+h);pop($('msvg'),'+'+h)}
  if(m.sp==='steal'){const fi=S.bag.findIndex(k=>k==='bar'||k==='drink');if(fi>=0){t+=` (${ITEMS[S.bag[fi]].n})`;S.bag.splice(fi,1)}else t='배고픔 하마가 배낭을 뒤졌지만 먹을 게 하나도 없었다! 하마가 시무룩해졌다.'}
  if(m.sp==='heavy'){const d=Math.max(1,Math.round(rnd(...m.atk)*1.8*(S.guard?.4:1)*(1-(S.up.def||0)*.08)));S.hp-=d;anim($('hsvg'),'hit');anim($('screen'),'hurt');pop($('hsvg'),'-'+d);hurtFX(m,S.guard);t+=` 의욕 -${d}`}
  if(S.hp<=0){S.hp=S.max;m.cur=Math.max(m.cur,Math.round(m.hp*.6));S.charge=0;S.faints=(S.faints||0)+1;t+='\n\n의욕이 바닥났다… 침대로 귀환했다.'}
  S.log+='\n'+t;return}
 if(!m.charging&&Math.random()<(m.boss?.3:.22)){m.charging=true;anim($('msvg'),'hit');S.log+=`\n${m.n}이(가) 힘을 모으고 있다…!\n다음 턴에 강공격이 온다! (버티기 추천)`;return}
 let d=rnd(...m.atk);if(m.charging){d=Math.round(d*2.2);m.charging=false}
 if(m.enraged)d+=3;
 const g=S.guard;if(g)d=Math.round(d*.4);if(S.shieldT>0){d=Math.round(d*.5);S.shieldT--}d=Math.max(1,Math.round(d*(1-(S.up.def||0)*.08)));
 S.hp-=d;anim($('msvg'),'lunge-l');anim($('hsvg'),'hit');pop($('hsvg'),(g?'방어! ':'')+'-'+d);anim($('screen'),'hurt');hurtFX(m,g);
 let t=`${m.n}의 ${pick(m.lines)}\n${g?'버티기로 막아냈다! ':''}의욕 -${d}`;
 if(S.hp<=0){S.hp=S.max;m.cur=Math.max(m.cur,Math.round(m.hp*.6));m.charging=false;S.charge=0;S.faints=(S.faints||0)+1;t+='\n\n의욕이 바닥났다… 침대로 귀환했다.\n(의욕 완전 회복. 몬스터도 조금 회복했다. 다시 도전!)'}
 S.log+='\n'+t;
}
function getEnd(k){try{const a=JSON.parse(localStorage.getItem('lazyrpgEnd'))||[];if(!a.includes(k)){a.push(k);localStorage.setItem('lazyrpgEnd',JSON.stringify(a))}}catch(e){}}
function ending(k){getEnd(k);render();const n=Object.keys(ENDS).indexOf(k)+1;
 scene(ENDSCN[k],'',()=>scene([['',`엔딩 ${n}. ${ENDS[k].name}\n${S.day}일째 하루가 끝났다.`,'end']],'',newDay))}
function offer(m){
 const d=()=>{};d.choices=[
  {t:'같이 눕는다',f:()=>{m.done=true;next();render();ending('nap')}},
  {t:hasFood()?'간식을 나눠 준다':'간식을 나눠 준다 (배낭에 간식 없음)',off:!hasFood(),f:()=>{S.bag.splice(S.bag.findIndex(k=>k==='bar'||k==='drink'),1);m.done=true;S.kills++;next();render();ending('snack')}},
  {t:'끝까지 싸운다',f:()=>{m.enraged=true;S.log='"유혹엔 안 넘어가!"\n귀찮음 마왕이 분노했다! (공격력 상승)';render()}},
 ];
 scene([['귀찮음 마왕','헉… 헉… 잠깐! 싸우지 말고…','offer'],['귀찮음 마왕','그냥 나랑 같이 누워서 쉬지 않겠느냐? 따뜻하고, 포근하고…','offer'],['','어떻게 할까?','offer']],'선택',d);
}
let fxMon=null;
function announce(m){fxMon=m;setTimeout(()=>scene([['','쿠구구궁… 강한 기운이 느껴진다!','midin'],[m.n,m.intro,'midtalk']],'보스 등장',()=>{S.log=`[보스] ${m.n}: "${m.say||m.intro}"\n\n(보스는 미룰 수 없다! 특수 공격에 주의)`;render()}),900)}
function ctr(el){const r=el.getBoundingClientRect(),sr=$('screen').getBoundingClientRect();return[r.left-sr.left+r.width/2,r.top-sr.top+r.height/2]}
function fxAt(el,html,ms=900){const[x,y]=ctr(el),f=document.createElement('div');f.className='fx';f.style.left=x+'px';f.style.top=y+'px';f.innerHTML=html;$('screen').append(f);setTimeout(()=>f.remove(),ms)}
function parts(n,cls,c,dist,extra=''){let h='';for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,d=dist*(.6+Math.random()*.6);h+=`<i class="${cls}" style="--c:${c};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--d:${(Math.random()*.1).toFixed(2)}s;${extra}"></i>`}return h}
const word=(t,c)=>`<i class="wd" style="--c:${c}">${t}</i>`;
const tier=()=>{const ua=S.up.atk||0;return ua>=5?4:ua>=3?3:ua>=1?2:1};
let nz=null;function ensureNz(){if(nz&&nz.sampleRate===ac.sampleRate)return;nz=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=nz.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
function noise(t0,d,v,f1,f2){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ensureNz();
 const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;fl.type='bandpass';fl.Q.value=1.2;fl.frequency.setValueAtTime(f1,t0);fl.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.004);g.gain.exponentialRampToValueAtTime(.001,t0+d);s.connect(fl).connect(g).connect(OUT());s.start(t0);s.stop(t0+d+.02)}
function hitSnd(t,crit){if(!sfxOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume();const n=ac.currentTime;
 if(t===1){tone(160,n,.18,'sine',.35,60);noise(n,.12,.4,900,300)}
 if(t===2){noise(n,.18,.35,1200,5000);tone(1400,n+.08,.25,'triangle',.12,1300);tone(2100,n+.08,.2,'sine',.06)}
 if(t===3){noise(n,.16,.3,1500,6000);[1319,1760,2637].forEach((f,i)=>tone(f,n+.07+i*.03,.35,'triangle',.1))}
 if(t===4){tone(200,n,.4,'sawtooth',.12,2400);noise(n,.3,.3,3000,8000);[2093,2637,3136,4186].forEach((f,i)=>tone(f,n+.12+i*.04,.3,'sine',.07))}
 if(crit)tone(80,n,.3,'square',.12,40)}catch(e){}}
function hurtSnd(guard){if(!sfxOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume();const n=ac.currentTime;
 if(guard){tone(1800,n,.15,'square',.06,1600);tone(900,n,.2,'triangle',.1)}else{tone(220,n,.25,'square',.12,70);noise(n,.15,.3,600,200)}}catch(e){}}
function hitFX(t,crit,focus){const el=$('msvg');
 if(t===1)fxAt(el,parts(7,'pf','#c89466aa',60)+parts(6,'pp','#8a5a3b',70,'--br:2px')+word(crit?'퍼퍽!!':'퍽!','#ffcf33'));
 if(t===2)fxAt(el,`<i class="sl" style="--c:#fff;--r:-35deg"></i>`+(focus?`<i class="sl" style="--c:#fff;--r:35deg;--d:.12s"></i>`:'')+parts(8,'pp','#e0e8f0',70,'--s:6px')+word(crit?'서걱!!':'슥!','#ffffff'));
 if(t===3)fxAt(el,`<i class="sl" style="--c:#ffcf33;--r:-35deg"></i><i class="sl" style="--c:#ffcf33;--r:35deg;--d:.1s"></i>`+(focus?`<i class="sl" style="--c:#fff4b0;--r:0deg;--d:.2s"></i>`:'')+parts(10,'st','#ffcf33',90)+`<i class="rg" style="--c:#ffcf33"></i>`+word(crit?'챙챙!!':'챙!','#ffcf33'));
 if(t===4){fxAt(el,`<i class="bm" style="--r:-30deg"></i><i class="bm" style="--r:30deg;--d:.12s"></i>`+(focus?`<i class="bm" style="--r:90deg;--d:.24s"></i>`:'')+`<i class="rg" style="--c:#7df9ff"></i><i class="rg" style="--c:#b197fc;--d:.15s"></i>`+parts(14,'st','#7df9ff',120)+word(crit?'번쩍번쩍!!':'번쩍!','#7df9ff'),1000);anim($('screen'),'zap')}
 if(crit)fxAt(el,`<i class="rg" style="--c:#ff4d4d"></i>`+parts(8,'pp','#ff4d4d',100));
 hitSnd(t,crit)}
const HURT={slime:['#7fd6ff','철퍽!'],ghost:['#d0b8ff','스르륵!'],dragon:['#ff7a3d','화르륵!'],golem:['#a8865f','쿵!'],goblin:['#ff4d4d','할퀴기!'],phone:['#8ad7ff','띠링띠링!'],boss:['#9b6bff','쿠웅!']};
function hurtFX(m,guard){tempFace('h',guard?'grd':'hurt',800);tempFace('m','grin',700);const el=$('hsvg'),[c,w]=HURT[m.s]||['#ff4d4d','퍽!'];
 if(guard)fxAt(el,'<i class="sh"></i>'+parts(8,'pp','#8cc8ff',70,'--s:6px')+word('막았다!','#8cc8ff'));
 else if(m.s==='golem')fxAt(el,parts(8,'pp',c,80,'--s:14px;--br:3px')+word(w,'#fff'));
 else if(m.s==='goblin'||m.s==='dragon')fxAt(el,`<i class="sl" style="--c:${c};--r:60deg"></i><i class="sl" style="--c:${c};--r:70deg;--d:.06s"></i><i class="sl" style="--c:${c};--r:80deg;--d:.12s"></i>`+parts(8,'pp',c,70)+word(w,'#fff'));
 else fxAt(el,parts(9,m.s==='phone'?'pp':'pf',c,80,m.s==='phone'?'--s:16px;--br:6px':'')+`<i class="rg" style="--c:${c}"></i>`+word(w,'#fff'));
 hurtSnd(guard)}
function hitMon(lines,d,crit,focus){
 const m=cur();m.cur-=d;anim($('hsvg'),'lunge-r');anim($('hero'),'swing');tempFace('h','atk',650);tempFace('m','hurt',700);hitFX(tier(),crit,focus);anim($('msvg'),'hit');pop($('msvg'),(crit?'치명타! ':'')+'-'+d);
 lines.push(`${crit?'치명타! ':''}${m.n}에게 ${d}의 데미지!`);
 if(m.boss&&!S.offer&&m.cur<=m.hp*.35){m.cur=Math.max(1,m.cur);S.offer=true;S.skipEnemy=true;lines.push('\n마왕이 비틀거린다…!');setTimeout(()=>offer(m),900);return}
 if(m.cur<=0){
  m.cur=0;m.done=true;S.kills++;setTimeout(()=>tempFace('h','win',1200),300);S.skipEnemy=true;const g=Math.round(m.hp*.5);S.xp+=g;const cn=Math.round(m.hp*.45);S.gold=(S.gold||0)+cn;if(!m.boss&&S.bag.length<BAGMAX&&Math.random()<(m.mid?1:.4)){const dk=pick(m.mid?['drink','drink','bomb','note','blanket']:['bar','bar','bar','coffee','charm','phones']);S.bag.push(dk);lines.push(`${ITEMS[dk].n}을(를) 주웠다! (배낭에 넣음)`)}
  lines.push(`${m.n}을(를) 처치했다! 경험치 +${g} · 코인 +${cn}`,'(이제 진짜로 하러 가기!)');
  while(S.xp>=need()){S.xp-=need();S.lv++;S.max+=10;S.hp=S.max;lines.push(`레벨 업! Lv.${S.lv} · 최대 의욕 ${S.max}`)}
  next();
  if(m.boss){lines.push('\n귀찮음 마왕을 물리쳤다!');const p=S.post||0,f=S.faints||0;const k=p>=3?'lazy':(p===0&&f===0)?'perfect':f>=2?'guts':'normal';setTimeout(()=>ending(k),900)}
  else if(S.i<0){
   const dd=(S.day||1)-1,hp=Math.round(BOSS.hp*(1+dd*.4));S.mons.push({...BOSS,hp,cur:hp,done:false,atk:BOSS.atk.map(a=>Math.round(a*(1+dd*.22)))});next();S.hp=S.max;if(S.bag.length<BAGMAX&&!hasFood()){S.bag.push('bar');lines.push('(배낭 바닥에서 초코바 하나를 찾았다!)')}
   lines.push('\n모든 몬스터를 물리쳤다… 그런데 하늘이 어두워진다.');
   setTimeout(()=>scene(BOSSIN,'최종 보스',()=>{S.log=`귀찮음 마왕: "${BOSS.intro}"\n\n(의욕 회복! 마왕은 미룰 수 없다)`;render();setTimeout(()=>{openMer();$('msay').textContent='마왕 앞 마지막 가게다옹! 단단히 준비하라옹.'},400)}),900);
  }
  else if(cur().mid){lines.push('\n…땅이 울린다!');announce(cur())}
  else{lines.push(`\n${cur().n}: "${cur().intro||'…'}"`);if(m.mid||Math.random()<.3){lines.push('\n…어디선가 방울 소리가 들린다.');setTimeout(openMer,900)}else say(cur().n,cur().intro||'')}
 }
}
$('a1').onclick=()=>turn(l=>{const crit=S.luck||Math.random()<.15+(S.up.crit||0)*.06;S.luck=false;const d=Math.round(rnd(12,18)*atkMul()*(crit?2:1));S.charge++;hitMon(l,d,crit)});
$('a2').onclick=()=>turn(l=>{S.charge=0;l.push('5분만 집중! 엄청난 집중력이 폭발한다!');hitMon(l,Math.round(rnd(36,46)*atkMul()),false,true)});
$('a5').onclick=()=>turn(l=>{S.guard=true;S.charge++;l.push('버티기 자세! 이번 턴 받는 피해가 크게 줄어든다.\n(필살기 게이지 +1)')});
$('a4').onclick=()=>{if(lock)return;const m=cur();S.post=(S.post||0)+1;m.charging=false;m.hp=Math.round(m.hp*1.2);m.cur=m.hp;
 S.mons.push(S.mons.splice(S.i,1)[0]);next();
 S.log=`"내일 할게…" ${m.n}을(를) 미뤘다.\n${m.n}이(가) 더 커져서 줄 맨 뒤로 갔다. (HP ${m.hp})\n\n${cur().n}: "${cur().intro||'…'}"`;render();if(cur()&&cur().mid)announce(cur())};
$('addf').addEventListener('submit',e=>{e.preventDefault();const n=$('newmon').value.trim();if(!n)return;
 const hp=rnd(40,75),mon={n:n+' 몬스터',s:pick(SHAPES),c:pick(COLORS),hp,cur:hp,done:false,atk:[6,12],lines:['"나중에 해도 되잖아" 공격!','귀찮음 오라 발산!','한숨 공격!'],intro:'나도 귀찮음이다! 무시하지 마라!'};
 const b=S.mons.findIndex(x=>x.boss&&!x.done);if(b>=0)S.mons.splice(b,0,mon);else S.mons.push(mon);
 $('newmon').value='';if(S.i<0)next();else next();S.log=`${n} 몬스터가 소환되었다!\n${mon.n}: "${mon.intro}"`;render()});
let tab='act';
function setTab(t){tab=t;document.querySelectorAll('.tabs button').forEach(b=>{const on=b.dataset.t===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});['act','bag','up'].forEach(k=>$('tp-'+k).hidden=k!==t)}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.t)});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))return;
 if($('title').classList.contains('on')){if(!$('title').classList.contains('menu-on')){e.preventDefault();titleMenu()}return}
 if($('help').classList.contains('on')||$('ask').classList.contains('on'))return;
 const k=e.key.toLowerCase();
 if($('story').classList.contains('on')){if((k===' '||k==='enter')&&!$('story').classList.contains('choosing')&&!(document.activeElement&&document.activeElement.tagName==='BUTTON')){e.preventDefault();adv()}return}
 if($('mer').classList.contains('on')){if(k>='1'&&k<='3'){const b=$('wares').children[+k-1];if(b&&!b.disabled)b.click()}if(k==='escape')$('mbye').click();return}
 if(k==='a')return setTab('act');if(k==='b')return setTab('bag');if(k==='u')return setTab('up');if(k==='?'||k==='h')return showHelp();
 if(!/^[1-8]$/.test(k))return;const n=+k;
 if(tab==='act'){const id=['a1','a2','a5','a4'][n-1];if(id&&!$(id).disabled)$(id).click()}
 else if(tab==='bag'){if(S.bag[n-1])useItem(n-1)}
 else if(tab==='up'){const u=UPS[n-1];if(u)buy(u.k)}});
$('ups').addEventListener('click',e=>{const b=e.target.closest('button');if(b)buy(b.dataset.k)});
const askOn=()=>{if(!$('story').classList.contains('on'))$('ask').classList.add('on')};
$('restart').onclick=askOn;$('reset').onclick=askOn;
$('askno').onclick=()=>$('ask').classList.remove('on');
$('askyes').onclick=()=>{$('ask').classList.remove('on');$('mer').classList.remove('on');lock=false;S=fresh();render();intro(PRO,firstHelp)};
function showHelp(){$('helpok').textContent='닫기';$('hitems').innerHTML=Object.values(ITEMS).map(it=>`<div>${it.ic}<span><b>${it.n}</b><small>${it.d} · 코인 ${it.p}</small></span></div>`).join('');$('help').classList.add('on');$('helpok').focus()}
function firstHelp(){let seen=false;try{seen=localStorage.getItem('lazyrpgHelp')==='1'}catch(e){}if(!seen){showHelp();$('helpok').textContent='알겠어요, 시작!'}}
$('helpb').onclick=showHelp;$('helpq').onclick=showHelp;$('a6').onclick=showHelp;
$('helpok').onclick=()=>{$('help').classList.remove('on');try{localStorage.setItem('lazyrpgHelp','1')}catch(e){}};
$('help').addEventListener('click',e=>{if(e.target.id==='help')$('helpok').click()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('help').classList.contains('on'))$('helpok').click()});

function toggleVoice(){if(!canVoice()){S.log+='\n\n(이 브라우저는 나레이션 목소리를 지원하지 않아요. 크롬이나 엣지에서 열어 보세요.)';render();return}voiceOn=!voiceOn;if(voiceOn&&!tts&&WS&&!wsVoice){pickVoice();if(!wsVoice){S.log+='\n\n(이 컴퓨터에 한국어 음성이 없어서 나레이션이 잘 안 들릴 수 있어요. 크롬이나 엣지를 써 보세요.)';render()}}try{localStorage.setItem('lazyrpgVoice',voiceOn?'1':'0')}catch(e){}if(!voiceOn){hush();spP=null;duck(false)}vUI();toast(voiceOn?'나레이션 켜짐':'나레이션 꺼짐');
 if(voiceOn){if($('story').classList.contains('on'))say($('sspk').textContent,full);else say('','나레이션을 켰어요.')}
 if($('story').classList.contains('on')&&!tw)schedule()}
function toast(t){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';document.body.append(el)}el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),1400)}
$('tvoice').onclick=toggleVoice;
function sfxUI(){const b=$('sfxb');b.classList.toggle('off',!sfxOn);b.textContent=sfxOn?'소리 ON':'소리 OFF';b.setAttribute('aria-pressed',sfxOn)}
$('sfxb').onclick=()=>{sfxOn=!sfxOn;try{localStorage.setItem('lazyrpgSfx',sfxOn?'1':'0')}catch(e){}sfxUI();if(sfxOn){sfx('up');if(wantBgm)startBgm('title');else setTimeout(syncMusic,50)}else stopBgm()};sfxUI();
(async()=>{try{tts=await window.claude?.use?.('tts')}catch(e){tts=null}vUI();
 if(tts){try{tts.onState(({state})=>{document.querySelectorAll('#tvoice').forEach(b=>b.classList.toggle('talk',state==='speaking'));duck(state==='speaking')})}catch(e){}}})();
let tHas=false,tConfirm=false;
function showTitle(has){tHas=has;tConfirm=false;wantBgm=true;
 $('tsky').innerHTML=[6,14,22,31,44,52,63,71,80,88,93,38].map((x,i)=>`<i class="star" style="left:${x}%;top:${5+(i*17)%45}%;animation-delay:${i*.25}s"></i>`).join('');
 const ms=[BASE[0],BASE[2],MIDS[0],BOSS];
 $('tparade').innerHTML=`<div style="left:8%">${HERO('atk')}</div>`+ms.map((m,i)=>`<div style="left:${30+i*16}%;animation-delay:${i*.2}s">${monSVG(m)}</div>`).join('');
 $('tmain').textContent=has?'이어하기':'시작하기';$('tnew').hidden=!has;$('thint').hidden=!has;$('tnew').textContent='처음부터 하기 (스토리 보기)';$('tnew').classList.remove('warn');
 $('title').classList.remove('menu-on');$('title').classList.add('on')}
function titleMenu(){if(!$('title').classList.contains('menu-on')){$('title').classList.add('menu-on');startBgm('title');setTimeout(()=>$('tmain').focus(),50)}}
function closeTitle(){$('title').classList.remove('on','menu-on')}
$('title').addEventListener('click',e=>{if(!e.target.closest('button'))titleMenu()});
$('tmain').onclick=()=>{closeTitle();if(tHas){wantBgm=false;stopBgm(.8);setTimeout(syncMusic,900)}else intro(PRO,firstHelp)};
$('tnew').onclick=()=>{if(!tConfirm){tConfirm=true;$('tnew').textContent='정말 처음부터? 한 번 더 누르세요';$('tnew').classList.add('warn');return}
 closeTitle();lock=false;S=fresh();render();intro(PRO,firstHelp)};
autoUI();
const start=d=>{const sv=(d&&d.mons)?d:load();S=sv||fresh();S.up=Object.assign({atk:0,hp:0,def:0,crit:0,heal:0},S.up);S.gold=S.gold||0;S.bag=S.bag||[];render();showTitle(!!sv);window.claude?.hot?.snapshot?.(()=>S)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
