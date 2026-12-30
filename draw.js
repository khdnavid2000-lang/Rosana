
// Axonometric model with a section plane through the right elevation.
const poses=[[.62,.48,33,3,2,3],[.63,.51,40,3,1,3],[.9,.37,36,3,1.6,3],[1.08,.34,31,3,2,1],[.9,.46,38,3,2,2],[.77,.71,51,3,0,2],[1.23,.4,45,3,2,4],[.68,.45,33,3,2,3]]
function house(i,u=1){
 const [angle,pitch,scale,X,Y,Z]=poses[i].map((v,j)=>poses[Math.max(i-1,0)][j]+(v-poses[Math.max(i-1,0)][j])*Math.min(u*2.8,1))
 const a=angle+.035*Math.sin(Math.PI*u),s=Math.sin(a),c=Math.cos(a),p=Math.sin(pitch),q=Math.cos(pitch)
 function pt([x,y,z]){
  x-=X;y-=Y;z-=Z
  return [(320+(x*c+y*s)*scale).toFixed(2),(320+((x*s-y*c)*p-z*q)*scale).toFixed(2)].join(',')
 }
 let out=`<defs><pattern id="brick" width="9" height="5" patternUnits="userSpaceOnUse" patternTransform="skewY(19)"><rect width="9" height="5" fill="#c7ab81"/><path d="M0 0H9M0 2.5H9M3 0V2.5M8 2.5V5" stroke="#eee3cb" stroke-width=".55"/></pattern><pattern id="slate" width="10" height="5" patternUnits="userSpaceOnUse" patternTransform="skewY(18)"><rect width="10" height="5" fill="#64626b"/><path d="M0 1H10M2 1V5" stroke="#b7b4b4" stroke-width=".55"/></pattern><linearGradient id="warm" x2=".4" y2="1"><stop stop-color="#faf2d3"/><stop offset="1" stop-color="#b9955f"/></linearGradient></defs>`
 const polygon=(pts,fill,w=1.15)=>out+=`<polygon points="${pts.map(pt).join(' ')}" fill="${fill}" stroke="#282d30" stroke-width="${w}"/>`
 const rule=(x,y,d=.85,color='#343739',dash='none')=>out+=`<polyline points="${pt(x)} ${pt(y)}" stroke="${color}" stroke-width="${d}" stroke-dasharray="${dash}" fill="none"/>`
 const front=(x,y,z,w,h,col,sw)=>polygon([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],col,sw)
 const side=(x,y,z,d,h,col,sw)=>polygon([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],col,sw)
 const flat=(x,y,z,w,d,col,sw)=>polygon([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],col,sw)
 function box(x,y,z,w,d,h,f,g=f,t=f){front(x,y,z,w,h,f);side(x+w,y,z,d,h,g);flat(x,y,z+h,w,d,t)}
 const final=i===7,cut=i>=4&&!final,kit=i===5,wall=final?'url(#brick)':'#cabfae',flank=final?'#967c5f':'#c9c0b1',roof=final?'url(#slate)':'#cdbfae',glass=final?'url(#warm)':'#818583',white='#f9f8f5',cream='#eae4d8',wood='#c3a47e'
 function win(x,y,z,w,h,col=glass){
  front(x,y,z,w,h,col,1.7)
  if(final){rule([x+w/2,y,z],[x+w/2,y,z+h],1.5,white);rule([x,y,z+h/2],[x+w,y,z+h/2],1.5,white);front(x-.04,y,z-.06,w+.08,.09,white,.3)}
 }
 function floor(z){box(0,0,z-.14,6,9,.14,white,cream,'#d4b58d');for(let j=.45;j<9;j+=.45)rule([0,j,z],[6,j,z])}
 if(i>=3){
  const h=i===3?Math.min(1,u*2+.05)*3:3
  box(0,0,-h,6,9,h,'#e6e1d8','#e5e1dc',white)
  for(let j=1;j<9;j+=1.5)rule([6,j,-h],[6,j,0])
  for(let k=1;k<6;k+=1.3)rule([k,0,-h],[k,0,0])
 }
 if(i===2)for(const v of [[6,0,0],[6,9,-3],[0,0,-3]])rule([6,0,-3],v,1,'#bd8981','4 5')
 box(-1,-7,-.12,8.4,16.8,.12,'#c7bfb1','#bab3a8',cream)
 box(-1,-6.25,0,.1,12,1.23,'#dcd5c9','#ddd5c8','#f2ebdf')
 flat(0,-3.7,.01,6,3.7,'#d5ccbc',0)
 if(final)flat(-1,-7,.01,8.4,1.3,'#788449',0)
 if(!cut){
  box(0,0,0,6,9,6.05,wall,flank,cream)
  win(.75,0,0,1.1,2.15);win(2.85,0,.68,2.25,1.38);side(6,1.95,3.8,1.05,1.3,glass,1.6)
  box(-.035,-.065,2.9,6.07,.07,.18,'#bdb29f')
 }else{
  side(0,0,0,9,6,wall);front(0,9,0,6,6,'#d4ccbd');floor(0)
  if(i===6)box(3.1,4,0,2.1,1.4,2.6,wood,'#b39d82','#e4d2b8')
  floor(3);front(0,4,3,6,3,'#d4ccbd')
  if(i===6){
   flat(0,0,3.02,6,4,white)
   for(let k=.6;k<6;k+=.6)rule([k,0,3.04],[k,4,3.04],.5,'#adaca7')
   for(let j=.6;j<4;j+=.6)rule([0,j,3.04],[6,j,3.04],.5,'#adaca7')
   box(1.3,3.18,3.3,2.2,.76,.7,wood,'#ad8761',white);box(1.84,3.21,4,1.13,.55,.21,white)
   front(1.7,3.95,4.37,1.4,1.12,'#c9cfce')
   box(.1,.2,3.03,1.16,2.64,.71,white,'#eeece8',white);flat(.2,.37,3.75,.95,2.27,'#e5e6e7')
  }
  box(5.86,8.85,0,.14,.15,6,wall)
 }
 front(0,0,3,6,3.13,wall);win(.8,0,3.73,1.53,1.51);win(3.55,0,3.73,1.53,1.51)
 if(i>=1){
  let d=i===1?Math.min(1,.12+u*2.4)*4.1:4.1
  if(!kit)box(0,-d,0,6,d,2.95,'#ece8df','#e6e3de',white)
  else{
   side(0,-d,0,d,2.95,'#e6e3de');front(0,0,0,6,3,'#e5e0d8')
   box(.1,-3.85,0,.86,4.1,.98,wood,'#a58972',white);box(.15,-.75,0,3.7,.76,1,wood,'#ac9275',white);box(1.6,-3.1,0,3.1,1.1,.95,wood,'#a98e73',white)
   for(let x of [2,3.2,4.4])box(x,-3.77,0,.42,.44,.72,wood,'#aa8d64','#dcc4a4')
  }
  front(0,-d,0,6,2.94,kit?'#9aa3a477':final?'#d2ad75':'#e7e4de')
  for(let j=0;j<4;j++)win(.13+1.44*j,-d,.075,1.39,2.58,kit?'#69747a70':final?glass:'#9ca2a4')
  let top=kit?3.07+Math.min(1,u*2.35)*2.49:3.07
  box(-.08,-d-.08,top-.14,6.16,d+.14,.14,white,white,white)
  flat(1.61,-d*.79,top,2.78,d*.51,final?'#a8b2c1':'#9fa6a5',2.2)
 }
 if(cut)flat(0,0,6,6,9,cream)
 polygon([[6,0,6.03],[6,4.5,9],[6,9,6.03]],flank)
 polygon([[-.15,4.5,9.07],[6.17,4.5,9.07],[6.17,9.28,6.04],[-.15,9.28,6.04]],roof)
 polygon([[-.23,-.26,6.06],[6.23,-.26,6.06],[6.23,4.5,9.1],[-.23,4.5,9.1]],roof)
 rule([6.17,4.5,8.94],[6.17,9.28,5.91],1.5);rule([6.2,-.28,5.93],[6.19,4.5,8.94],1.3);rule([-.23,-.26,5.93],[6.2,-.28,5.93],1.4)
 box(.44,4.86,8.2,.75,.94,1.95,wall,flank,'#e7dac6')
 if(i>=2){
  let h=i===2?Math.min(1,.16+u*2.5)*2.08:2.08,d=h*1.53
  front(.78,.43,6.43,4.52,h,final?'#e8d3b3':'#e6e0d9')
  polygon([[5.3,.43,6.43],[5.3,d+.43,6.43+h],[5.3,.43,6.43+h]],final?'#43434a':'#f3f2ed')
  box(.64,.31,6.43+h,4.8,d+.25,.1,roof,roof,final?'#77777d':roof)
  for(let j of [1.1,3.2])win(j,.42,6.59,1.57,h*.75)
 }
 return `<svg viewBox="0 0 640 640" stroke-linejoin="round" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">${out}</svg>`
}
function wire(n,hero=false){
 let paths=[]
 const line=(...a)=>paths.push('M'+a.join(' '))
 const rect=(x,y,w,h,m=0,v=0)=>{
  line(x,y,x+w,y,x+w,y+h,x,y+h,x,y)
  for(let i=1;i<m;i++)line(x+w*i/m,y,x+w*i/m,y+h)
  for(let i=1;i<v;i++)line(x,y+h*i/v,x+w,y+h*i/v)
 }
 const [a,b,c,d]=[[365,140,778,475],[315,138,1160,480],[478,94,1128,476],[338,98,950,443],[350,180,1020,407],[265,30,1058,430]][n]
 rect(a,b,c-a,d-b);line(a,b,0,-70);line(c,b,1280,-50);line(a,d,-50,610);line(c,d,1330,590)
 for(let i=0;i<=14;i++)line(a+i*(c-a)/14,d,-225+i*126,640)
 for(let i=1;i<7;i++){let y=d+(640-d)*(i/7)**1.7;line(a-(y-d)*2.7,y,c+(y-d)*2.7,y)}
 if(n===0){
  rect(516,89,171,150,3);rect(561,106,98,120);rect(505,233,191,6)
  for(let x of [356,482,770,911]){rect(x,0,8,500);rect(x-10,500,28,7)}
  for(let x of [20,154]){rect(x,0,115,207);rect(x+9,8,98,189,2,2)}
  rect(976,0,221,476,2,2);rect(1022,87,153,308);line(178,456,222,146,254,146,301,462)
  for(let i=0;i<6;i++)line(219-i*7,177+i*46,256+i*7,177+i*46)
 }else if(n===1){
  rect(392,179,494,292,4);rect(407,194,463,269,4);rect(1091,169,190,164,2)
  for(let x of [305,527])line(x,0,x+62,86,x+208,86,x+171,0)
  rect(963,0,44,148);rect(1054,344,245,133,3)
 }else if(n===2){
  rect(525,123,192,417,2);rect(743,208,128,236,2);rect(995,211,110,245)
  line(0,351,477,351,477,582);line(0,520,328,340,485,340,292,600);line(902,445,1111,445,1332,607,778,607,778,447,902,445)
  for(let i=0;i<3;i++){let x=900+i*120;line(x,0,x,78);rect(x-23,78,46,55)}
  line(100,0,0,320,334,320,439,0)
 }else if(n===3){
  line(0,340,438,0,854,0,1280,340);rect(518,107,236,177,3,2);rect(507,285,258,8);rect(538,320,197,119)
  line(588,582,792,369,1142,369,1310,541);rect(889,315,108,102);rect(32,357,341,180,3)
 }else if(n===4){
  rect(384,181,493,73,5);rect(410,328,466,77,5);rect(925,166,83,243)
  rect(584,267,113,55);rect(610,317,76,69);line(648,386,648,409,595,417,698,417)
  rect(78,129,308,381);rect(1024,124,252,393);rect(77,0,1199,73)
 }else{
  rect(518,181,244,240);rect(544,225,192,196);rect(504,171,272,10);rect(590,66,102,76,2,2)
  for(let x of [343,826])rect(x,32,118,200,2,2)
  for(let x of [121,858]){rect(x,352,311,128);line(x,352,x+115,293,x+367,293,x+311,352);line(x+367,293,x+367,422,x+311,480)}
  rect(517,445,194,121);line(517,445,590,374,691,374,711,445)
 }
 return `<svg viewBox="0 0 1280 586" preserveAspectRatio="${hero?'xMidYMid slice':'none'}" aria-hidden="true">${paths.map(d=>`<path d="${d}" pathLength="1"/>`).join('')}</svg>`
}


function fireplace(){
 const shapes=[
 'M62 0V625H1325V0 M62 625L-200 735 M1325 625L1610 740',
 'M487 644V360H878V644Z M500 625V363H864V625Z M587 321V174H774V321Z M680 174V321 M587 247H774',
 'M196 501V105H420V501Z M225 125H395V487H225Z M306 125V485 M225 310H395 M934 502V104H1152V502Z M955 124H1127V479H955Z M1040 124V483 M955 309H1127',
 'M-78 470H460V651H-78 M460 470L325 525V707H-60 M-20 525H325 M460 651L325 707',
 'M875 629V458H1234V629Z M875 458L944 482H1376L1234 458 M944 482V708H1376 M875 629L944 708 M1065 637H1258V772H1065Z M1258 772L1366 845',
 'M489 909H850L757 546H579Z M489 909V745H850V909 M579 546V678L489 909 M757 546V678L850 909 M579 678H757',
 'M0 646H1333 M0 676H1333 M0 721H1333 M0 788H1333 M0 883H1333 M262 926L430 625 M443 926L536 625 M651 926L662 625 M887 926L790 625 M1101 926L886 625'
 ]
 return '<svg viewBox="0 0 1333 926" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+shapes.map(d=>'<path d="'+d+'"/>').join('')+'</svg>'
}
