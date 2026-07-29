//let pRadian = 0.0;
//const pRadius = 100;

let oR = 220;
let kakudo = 0;
let addX = 0;
let tX = 0;
let tY = 0;
let h;

const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(0);
  noStroke();
  oX = width / 2;
  oY = height / 2;
  frameRate(25);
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

  colorMode(HSB, 100);
  fill(0, 20); //二つだと色と透明度になる
  rect(0, 0, width, height);
  translate(width / 2, height / 2); //transrate()は原点の設定


  let pX = oR * cos(kakudo);
  let pY = oR * sin(kakudo);

  h = frameCount % 100;
  fill(h, 80, 80);

  ellipse(pX, pY, 18, 18);
  fill(0, 0, 100);

  textSize(25);
  textFont("TimesNewRomanPSMT");
  textAlign(CENTER, CENTER);
  text("Loading", 0, 0);

  kakudo += PI * 0.05;

  tX = 30 + addX;
  tY = 7;



  if (tX >= 70) {
    addX = 0;
  }

  if (frameCount % 7 == 1) {
    ellipse(tX, tY, 4, 4);
    addX = addX + 8;

  }

}
