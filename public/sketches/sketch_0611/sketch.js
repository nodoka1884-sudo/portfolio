let d;
let dr = 300;
let dEn;
let h;
let hr = 200;
let hEn;
let m;
let mr = 140;
let mEn;
let s;
let sr = 140;
let sEn;


const DESIGN_W = 1920 * 0.8;
const DESIGN_H = 1200 * 0.8;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB);

}

function windowResized() {
  fitCanvasToWindow();
}

function fitCanvasToWindow() {
  const scaleFactor = min(windowWidth / DESIGN_W, windowHeight / DESIGN_H);
  const cnv = document.querySelector('canvas');
  cnv.style.width = (DESIGN_W * scaleFactor) + 'px';
  cnv.style.height = (DESIGN_H * scaleFactor) + 'px';
}


function draw() {

  background(0, 0, 0);  //背景色を指定して1回だけ塗る。

  noStroke();
  d = day();
  h = hour();
  m = minute();
  s = second();
  let angleS = new Array(60);
  let angleM = new Array(60);
  let angleH = new Array(24);
  let angleD = new Array(30);
  //  textSize(15);
  //  text("今の時刻は"+ d + "日"+ h + "時"+ m + "分"+ s + "秒" ,100,100);
  for (let i = 0; i < 60 - s; i++) {
    let sColor = map(i, 0, 60, 0, 150);
    angleS[i] = (2 * PI / 60) * i - PI / 2;
    let sx = width / 2 + 250 + sr * cos(angleS[i]);
    let sy = height / 2 - 50 + sr * sin(angleS[i]);
    if (i == 60 - s - 1) {
      sEn = 25;
      fill(sColor, 80, 60);

    } else {
      sEn = 10;
      fill(0, 0, 15);
    }
    let gyo = floor(i / 10);
    let retsu = i % 10;
    let cx = width / 2 - 600 + retsu * 20;
    let cy = height / 2 - 100 + gyo * 20;

    let gyo2 = floor(i / 20);
    let retsu2 = i % 20;
    let cx2 = width / 2 - 600 + retsu2 * 20;
    let cy2 = height / 2 + 100 + gyo2 * 20;


    let lx = width / 2 - 600 + i * 20;
    let ly = height / 2 - 300;


    circle(sx, sy, sEn);
    circle(cx, cy, sEn);
    circle(cx2, cy2, sEn);
    circle(lx, ly, sEn);
    textSize(30);
    text(60 - s, width / 2 + 150, height / 2 + 200);

  }
  /*
  for(let i = 0; i < 60-m ;i++){
  let mColor = map(i,0,60,0,150);
  angleM[i] = (2*PI / 60 )* i - PI/2;
  let mx = width/2 + mr*cos(angleM[i]);
  let my = height/2 + mr*sin(angleM[i]);
  if(i == 60-m-1){
  mEn = 24;
  fill(mColor,80,60);
}else{
mEn = 14;
fill(0,0,15);

}
circle(mx,my,mEn);
}

for(let i = 0; i < 24-h ;i++){
let hColor = map(i,0,24,0,150);
angleH[i] = (2*PI /24 )* i - PI/2;
let hx = width/2 + hr*cos(angleH[i]);
let hy = height/2 + hr*sin(angleH[i]);
if(i == 24-h-1){
hEn = 50;
fill(hColor,80,60);
}else{
hEn = 24;
fill(0,0,15);
}
circle(hx,hy,hEn);
}
for(let i = 0; i < 30-d ;i++){
let dColor = map(i,0,30,0,150);
angleD[i] = (2*PI /30 )* i - PI/2;
let dx = width/2 + dr*cos(angleD[i]);
let dy = height/2 + dr*sin(angleD[i]);
if(i == 30-d-1){
dEn = 74;
fill(dColor,80,60);
}else{
dEn = 50;
fill(0,0,15);
}
// circle(dx,dy,dEn);
}

*/

}
