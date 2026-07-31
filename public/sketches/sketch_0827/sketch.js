let st = "ライスぺ\n終わりません";
let fSize = 10;//文字のサイズ

let x = 0;
let y = 0;



const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(0, 0, 0);
  x = width / 2;
  y = height / 2;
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
  background(0, 0, 0);
  fill(255, 150, 150);
  noStroke();
  textFont("Noto Sans JP");
  textAlign(CENTER, BOTTOM);
  textSize(fSize);
  text(st, x, y);  //文字、ｘ、ｙ　文字を書くための関数
  fSize = fSize + (100 - fSize) / 50.0;
}




function handleTap() {
  fSize = 0;
  x = random(width);
  y = random(height);

  text(st, x, y);
  fSize = fSize + (100 - fSize) / 50.0;
}

function touchStarted() {
  //console.log("タッチされました");
  handleTap()
  return false;
}


function mousePressed() {
  handleTap()
}