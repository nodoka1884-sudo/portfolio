//マトリックスの方の宣言
let retsuNum = 8;
let gyoNum = 6;

let mx = new Array(retsuNum * gyoNum);
let my = new Array(mx.length);
let mr = new Array(mx.length);
let leftX;
let topY;

let marginX = 100;
let marginY = 90;

//うごく円

let ux = 0;
let uy = 0;
let ur = 10;
let addX = 5;
let addY = 5;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  leftX = width / 2 - marginX * (retsuNum - 1) / 2;
  topY = height / 2 - marginY * (gyoNum - 1) / 2;

  for (let i = 0; i < mx.length; i++) {
    let retsu = i % retsuNum;
    let gyo = floor(i / retsuNum);

    mx[i] = leftX + marginX * retsu;
    my[i] = topY + marginY * gyo;
    mr[i] = 8;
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
  background(255);  //背景色を指定して1回だけ塗る。

  noStroke();
  fill(48, 30, 50);

  if (ux > width) {
    addX = addX * -1;
  }
  if (ux < 0) {
    addX = addX * -1;
  }
  if (uy > height) {
    addY = addY * -1;
  }
  if (uy < 0) {
    addY = addY * -1;
  }
  ux = ux + addX;
  uy = uy + addY;
  circle(ux, uy, ur);



  for (let i = 0; i < mx.length; i++) {

    let kyori = dist(mx[i], my[i], ux, uy);
    let ookisa = 150 - kyori;
    //print(mx[i]);

    if (ookisa < 6) {
      ookisa = 6;
      colorMode(HSB, 100);
      fill(0, 0, 80);
    } else {
      colorMode(HSB, 100);
      fill(ookisa, 90, 90);
    }

    mr[i] = mr[i] + (ookisa - mr[i]) / 10.0;

    //print(mr[i]);
    circle(mx[i], my[i], mr[i] * 2);

  }
}
