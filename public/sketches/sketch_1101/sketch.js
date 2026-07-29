let retsuNum = 20;
let gyoNum = 20;

let x = new Array(retsuNum * gyoNum);
let y = new Array(x.length);
let r = 20;

let marginX = 40;
let marginY = 40;

let iX = new Array(x.length);
let iY = new Array(x.length);
let iX2 = new Array(x.length);
let iY2 = new Array(x.length);


let leftX;
let topY;

let retsu = new Array(x.length);
let gyo = new Array(x.length);
let oshita = false;

let h = new Array(x.length);

const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  leftX = width / 2 - marginX * (retsuNum - 1) / 2;
  topY = height / 2 - marginY * (gyoNum - 1) / 2;

  for (let i = 0; i < x.length; i++) {
    if (oshita == false) {
      retsu[i] = i % retsuNum;
      gyo[i] = floor(i / retsuNum);
      x[i] = random(width);
      y[i] = random(height);
      iX2[i] = random(width);
      iY2[i] = random(height);

    }
    iX[i] = leftX + marginX * retsu[i];
    iY[i] = topY + marginY * gyo[i];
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
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。

  for (let i = 0; i < x.length; i++) {
    h = i / 4;
    s = i / 2;
    b = 1 + i / 2;

    colorMode(HSB, 100);
    noStroke();
    fill(h, s, b, 80);
    if (oshita == true) {
      x[i] = x[i] + (iX[i] - x[i]) / 20.0;
      y[i] = y[i] + (iY[i] - y[i]) / 20.0;
      // print(x[i]);
    } else {
      x[i] = x[i] + (iX2[i] - x[i]) / 20.0;
      y[i] = y[i] + (iY2[i] - y[i]) / 20.0;

    }
    circle(x[i], y[i], r);
  }
}

function mousePressed() {
  oshita = true;

}

function mouseReleased() {
  oshita = false;

}
function touchStarted() {
  oshita = true;
  return false;
}
function touchEnded() {
  oshita = false;
  return false;
}