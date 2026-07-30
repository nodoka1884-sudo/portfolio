let x = 0;
let y = 0;
let r = 0;
let addX = 0;
let addY = 0;
let addR = 0;

let leftX = 0;
let topY = 0;
let hen = 0;
let mojiS = 0;
let cX;
let cY;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB, 360, 100, 100, 100);
  x = width / 2;
  y = height / 2;
  hen = 800;
  leftX = width / 2 - hen / 2;
  topY = height / 2 - hen / 2;
  addX = random(-5, 5);
  addY = random(-5, 4);
  addR = random(0.1, 1);
  r = random(10, 200);
  mojiS = random(20, 120);
  cX = random(leftX + 50, leftX + hen - 50);
  cY = random(topY, topY + hen - 10);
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
  fill(0, 0, 80, 100);
  rect(leftX, topY, hen, hen);



  noStroke();
  fill(frameCount % 360, 100, 100, 100);
  ellipse(x, y, r, r);

  x += addX;
  y += addY;
  r += addR;

  if (r > 200 || r < 10) {
    addR *= -1;
  }

  // 右端
  if (x + r / 2 > width / 2 + hen / 2) {
    x = width / 2 + hen / 2 - r / 2;
    addX *= -1;
  }
  // 左端
  if (x - r / 2 < width / 2 - hen / 2) {
    x = width / 2 - hen / 2 + r / 2;
    addX *= -1;
  }
  // 下端
  if (y + r / 2 > height / 2 + hen / 2) {
    y = height / 2 + hen / 2 - r / 2;
    addY *= -1;
  }
  // 上端
  if (y - r / 2 < height / 2 - hen / 2) {
    y = height / 2 - hen / 2 + r / 2;
    addY *= -1;
  }

  if (mouseIsPressed == false) {
    textSize(mojiS);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    fill(frameCount % 360, 100, 80, 100);
    let moji = "CIRCLE"
    text(moji, cX, cY);
  }
}




function handleTap() {
  addX = random(-5, 5);
  addY = random(-5, 4);

  //  frameCount = 0;
  cX = random(leftX + hen / 5, leftX + hen * 0.8);
  cY = random(topY + hen / 5, topY + hen * 0.9);

  //r = random(10,200);

  mojiS = random(20, 120);
}

function touchStarted() {
  //console.log("タッチされました");
  handleTap()
  return false;
}


function mousePressed() {
  handleTap()
}
