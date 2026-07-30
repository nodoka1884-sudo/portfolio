let x1 = 0;
let x2 = 0;
let enX1 = 0;
let enX2 = 0;

let y = 0;
let r = 70;
let w = 140;
let h = r * 2;
let oshita = false;
let tomare = false;
let kaeru = false;
let kaetta = false;



const DESIGN_W = 1920 * 0.6;
const DESIGN_H = 1200 * 0.6;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  x1 = width / 2 - w / 2;
  enX1 = width / 2 - w / 2;
  x2 = width / 2 + w / 2;
  enX2 = width / 2 + w / 2;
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
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。

  noStroke();
  fill(125, 125, 125);
  rect(x1, y - r, w, h);
  noStroke();
  circle(x1, y, r * 2, PI);
  circle(x2, y, r * 2, PI);
  fill(255);
  strokeWeight(8);
  stroke(125, 125, 125);
  circle(enX1, y, (r - 3) * 2);
  fill(100);
  noStroke();
  textStyle(BOLD);

  textSize(30);
  textAlign(CENTER, CENTER);
  text("OFF", x2, y);

  let kyori = dist(enX1, y, mouseX, mouseY);
  if (oshita == true && tomare == false) {
    enX1 = enX1 + 5;
    tomare = false;
    if (enX1 == enX2) {
      tomare = true;
    }
  }
  if (tomare == true) {
    enX1 = x2;
    noStroke();
    fill(0, 240, 150);
    rect(x1, y - r, w, h);
    circle(x1, y, r * 2, PI);
    circle(x2, y, r * 2, PI);
    fill(255);
    strokeWeight(8);

    stroke(0, 240, 150);
    circle(enX1, y, (r - 3) * 2);
    textStyle(BOLD);

    textSize(30);
    textAlign(CENTER, CENTER);
    text("ON", x1, y);
    noStroke();
    fill(0, 240, 150);
    text("ワァ〜", x1, y - r * 2);
  }
  if (oshita == false && kaeru == true) {
    tomare = false;
    enX1 = enX1 - 5;
    if (enX1 == x1) {
      kaetta = true;
    }
    if (kaetta == true) {
      enX1 = x1;
    }
  }

}

function handleTap() {
  oshita = false;
  let kyori = dist(enX1, y, mouseX, mouseY);
  if (kyori < r) {
    oshita = true;

  }
  kaeru = false;
  if (tomare == true && kyori < r) {
    kaeru = true;
    oshita = false;
  }
  if (kaetta == true && kyori < r) {
    kaetta = false;
  }
}

function touchStarted() {
  //console.log("タッチされました");
  handleTap()
  return false;
}


function mousePressed() {
  handleTap()
}
