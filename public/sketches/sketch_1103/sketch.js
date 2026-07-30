let ox;
let oy;
let cx = new Array(300);
let cy = new Array(cx.length);
let cr = 2;
let or = new Array(cx.length);
let kakudo = new Array(cx.length);
let oshita = false;

let cassiopeia;
let kakudoC1 = new Array(3);
let kakudoC2 = new Array(2);
let c1x = new Array(kakudoC1.length);
let c1y = new Array(kakudoC1.length);
let c1r = new Array(kakudoC1.length);
let c2x = new Array(kakudoC2.length);
let c2y = new Array(kakudoC2.length);
let c2r = new Array(kakudoC2.length);
let cassiR;

let cassiK;
let cassimojiX;
let cassimojiY;

let hr;

let buttonX;
let buttonY;
let w = 100;
let h = 50;

let s = 28;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  ox = width / 2;
  oy = height / 2;
  for (let i = 0; i < cx.length; i++) {
    kakudo[i] = random(0, TWO_PI);
    or[i] = random(1, height / 2);

  }
  for (let i = 0; i < kakudoC1.length; i++) {
    kakudoC1[i] = QUARTER_PI / kakudoC1.length * i;
    c1r[i] = 220;

  }
  for (let i = 0; i < kakudoC2.length; i++) {
    kakudoC2[i] = QUARTER_PI / (kakudoC1.length * kakudoC2.length) * (i * 2 + 1);
    c2r[i] = 250;

  }

  cassiK = TWO_PI - QUARTER_PI / 3;

  buttonX = width - 300;
  buttonY = height - 70;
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
  background(10, 10, 10);  //背景色を指定して1回だけ塗る。
  noStroke();

  fill(10, 10, 20);
  circle(ox, oy, height);

  if (oshita == true && mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
    && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2) {
    //  hr = hr + (10 - hr)/20.0;
    hr = 8;
    fill(0, 255, 255);

  } else {
    hr = 2;
    fill(255);

  }
  circle(ox, oy, hr);

  for (let i = 0; i < cx.length; i++) {
    cx[i] = width / 2 + or[i] * cos(kakudo[i]);
    cy[i] = height / 2 - or[i] * sin(kakudo[i]);

    noStroke();
    fill(200);
    circle(cx[i], cy[i], cr);
    kakudo[i] = kakudo[i] + 0.001;

  }

  for (let i = 0; i < kakudoC1.length; i++) {
    c1x[i] = width / 2 + c1r[i] * cos(kakudoC1[i]);
    c1y[i] = height / 2 - c1r[i] * sin(kakudoC1[i]);
    noStroke();
    if (oshita == true && mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
      && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2) {
      fill(0, 255, 255);
      //  fill(255);

      //  cassiR = cassiR + (8 - cassiR)/50.0;
      cassiR = 8;

    } else {
      fill(200);
      cassiR = 2;

    }
    circle(c1x[i], c1y[i], cassiR);
    kakudoC1[i] = kakudoC1[i] + 0.001;

  }
  for (let i = 0; i < kakudoC2.length; i++) {
    c2x[i] = width / 2 + c2r[i] * cos(kakudoC2[i]);
    c2y[i] = height / 2 - c2r[i] * sin(kakudoC2[i]);
    noStroke();
    if (oshita == true && mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
      && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2) {
      fill(0, 255, 255);
      //  fill(255);

      //  cassiR = cassiR + (8 - cassiR)/50.0;
      cassiR = 8;

    } else {
      fill(200);
      cassiR = 2;
    }
    circle(c2x[i], c2y[i], cassiR);
    kakudoC2[i] = kakudoC2[i] + 0.001;


  }

  cassimojiX = ox + 310 * cos(cassiK);
  cassimojiY = oy + 310 * sin(cassiK);


  if (oshita == true && mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
    && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2) {
    textSize(40);
    textAlign(CENTER, BOTTOM);
    textFont("YuGo-Medium");
    noStroke();
    fill(255);
    text("北極星", ox, oy - 12);
    text("カシオペア座", cassimojiX, cassimojiY);
  }
  cassiK = cassiK - 0.001;

  noStroke();
  if (mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
    && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2) {
    w = w + (240 - w) / 20.0;
    h = h + (120 - h) / 20.0;
  } else {
    w = w + (150 - w) / 20.0;
    h = h + (75 - h) / 20.0;
  }

  if (mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
    && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2 && oshita == true) {
    fill(0, 150, 150);
  } else {
    fill(70);
  }

  rect(buttonX - w / 2, buttonY - h / 2, w, h);
  if (mouseX < buttonX + w / 2 && mouseX > buttonX - w / 2
    && mouseY < buttonY + h / 2 && mouseY > buttonY - h / 2) {
    s = s + (30 - s) / 20.0;
  } else {
    s = s + (20 - s) / 20.0;
  }
  textSize(s);
  textFont("Noto Sans JP");

  textAlign(CENTER, CENTER);
  noStroke();
  fill(255);
  text("ほしをみる", buttonX, buttonY);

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