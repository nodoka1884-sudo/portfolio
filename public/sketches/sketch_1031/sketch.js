let retsuNum = 40;
let gyoNum = 30;

let x = new Array(retsuNum * gyoNum);
let y = new Array(x.length);
let xx = new Array(x.length);
let yy = new Array(x.length);
let xxx = new Array(x.length);
let yyy = new Array(x.length);

let r = 30;
let rr = 15;
let rrr = 13;

let leftX;
let topY;

let marginX = r * 2 + 7;
let marginY = r * 2 + 7;




const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  leftX = width / 2 - marginX * (retsuNum - 1) / 2;
  topY = height / 2 - marginY * (gyoNum - 1) / 2;

  for (let i = 0; i < x.length; i++) {
    let retsu = i % retsuNum;
    let gyo = floor(i / retsuNum);

    x[i] = leftX + marginX * retsu;
    y[i] = topY + marginY * gyo;
    xx[i] = x[i];
    yy[i] = y[i];

  }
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
  background(60, 0, 60);  //背景色を指定して1回だけ塗る。

  for (let i = 0; i < x.length; i++) {

    noStroke();
    fill(190);

    circle(x[i], y[i], r * 2);

    let kakudo = atan2(mouseY - y[i], mouseX - x[i]);   //マウスとx[i],y[i]との角度を求める
    let hankei = 12;    //大きい円の中心から小さい円の中心までの距離
    let ixx = x[i] + hankei * cos(kakudo);    //動く円のx座標の目標値を計算
    let iyy = y[i] + hankei * sin(kakudo);    //動く円のy座標の目標値を計算
    xx[i] = xx[i] + (ixx - xx[i]) / 3.0;     //xxをixxに近づける
    yy[i] = yy[i] + (iyy - yy[i]) / 3.0;     //yyをiyyに近づける


    strokeWeight(6);

    stroke(255, 30, 30);
    fill(40, 0, 0);
    circle(xx[i], yy[i], rr * 2);      //動く円の描画


  }
}
