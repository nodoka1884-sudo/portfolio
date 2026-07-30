let nagasa1 = 150;
let nagasa2 = 300;
let count = 0;
let angle1 = 0;
let angle2 = 0;

let haba = 350;
let n = 1;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background("#eae7db");  //背景色を指定して1回だけ塗る。
  colorMode(HSB, 360, 100, 100, 100);
  frameRate(80);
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
  translate(width / 2, height / 2);

  if (count > 1000) {
    noLoop();
  }
  noFill();
  strokeWeight(1.25);
  stroke(0, 80, 80, 80);

  beginShape();
  for (let i = 0; i < count; i++) {
    angle1 = (i / nagasa1) * TWO_PI;
    let y = sin(angle1) * haba;
    angle2 = (i / nagasa2) * HALF_PI * n;
    let x = cos(angle2) * haba;
    vertex(x, y);
  }
  endShape();
  count += 2;
}


function handleTap() {
  redraw();
  background("#eae7db");  //背景色を指定して1回だけ塗る。
  count = 0;
  n += 1;
}

function touchStarted() {
  //console.log("タッチされました");
  handleTap()
  return false;
}

function mouseClicked() {
  handleTap()
}

