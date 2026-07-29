let x = 820;
let y = -20;
let ix = x;
let iy = 300;
let n = 0;

let ty = y;
let tiy = iy + 50;

let ty2 = ty;
let tiy2 = tiy + 50;

let ty3 = ty2;
let tiy3 = tiy2 + 100;

let cx = new Array(2);
let cy = new Array(cx.length);
let cr = new Array(cx.length);
let crr = new Array(cx.length);

let tY;
let tX;

let mx = 120;
let my = -20;
let miy = 700;

let my2 = my;
let miy2 = miy - 65;

let my3 = my2;
let miy3 = miy2 - 45;

const DESIGN_W = 1920;  // ← このスケッチが想定していた元のサイズ
const DESIGN_H = 1200;  // ← 縦横比が違うならそれぞれ設定

function setup() {
  createCanvas(DESIGN_W, DESIGN_H); // 内部解像度は固定のまま
  fitCanvasToWindow();
  for (let i = 0; i < cx.length; i++) {
    cx[i] = 300 + i * 200;
    cy[i] = 350;
    cr[i] = 200;
    crr[i] = 60;
  }
}

function windowResized() {
  fitCanvasToWindow(); // resizeCanvasは呼ばない
}

function fitCanvasToWindow() {
  const scaleFactor = min(windowWidth / DESIGN_W, windowHeight / DESIGN_H);
  const cnv = document.querySelector('canvas');
  cnv.style.width = (DESIGN_W * scaleFactor) + 'px';
  cnv.style.height = (DESIGN_H * scaleFactor) + 'px';
}

function draw() {
  colorMode(RGB);
  background(255);  //背景色を指定して1回だけ塗る。

  noStroke();
  fill(0);
  beginShape();
  vertex(0, 0);
  vertex(500, 0);
  bezierVertex(600, 200, 50, 900, 0, 700);
  endShape(CLOSE);

  beginShape();
  vertex(width, 700);
  bezierVertex(width - 450, 700, width - 450, 900, width - 600, height);
  vertex(width, height);
  endShape(CLOSE);

  fill(255, 200, 200);
  ellipse(120, 800, 300, 200);

  fill(10, 10, 0);
  ellipse(150, 750, 10, 10);
  ellipse(180, 750, 10, 10);

  fill(255, 255, 150);
  triangle(-10, 50, 40, 20, 80, 50);
  triangle(700, 50, 740, 20, 790, 50);
  quad(-10, 50, 80, 50, 110, 130, -30, 130);
  quad(700, 50, 790, 50, 820, 130, 680, 130);


  strokeWeight(0.5);
  stroke(0);
  fill(255);
  circle(cx, cy, cr);
  circle(cx + 200, cy + 200, cr);


  x = x;
  y += (iy - y) / 20.0;
  textSize(44);
  textAlign(LEFT, TOP);
  noStroke();
  fill(255, 100, 100);
  textFont("GillSans-Bold");
  text("HAPPY", x, y);
  strokeWeight(1.5);
  stroke(0);
  fill(255);
  circle(300, 350, 200);
  circle(500, 350, 200);
  n += 1;

  if (n > 20) {
    ty += (tiy - ty) / 20.0;
    textSize(44);
    noStroke();
    fill(255, 100, 100);
    textFont("GillSans-Bold");
    textAlign(LEFT, TOP);
    text("NEW YEAR", x, ty);
  }

  if (n > 40) {
    ty2 += (tiy2 - ty2) / 20.0;
    textSize(44);
    fill(255, 100, 100);
    textFont("GillSans-Bold");
    textAlign(LEFT, TOP);
    text("2021", x, ty2);
  }

  if (n > 100) {
    ty3 += (tiy3 - ty3) / 20.0;
    textSize(26);
    textAlign(LEFT, TOP);
    fill(0);
    textFont("HiraginoSans-W4");
    text("今年もよろしくお願いします。", x, ty3);
  }

  if (n > 200) {
    my += (miy - my) / 20.0;
    strokeWeight(1);
    stroke(255, 200, 200);

    fill(255, 255, 235);
    ellipse(mx, my, 200, 100);
  }
  if (n > 220) {
    my2 += (miy2 - my2) / 20.0;
    strokeWeight(1);
    stroke(255, 200, 200);

    fill(255, 255, 235);
    ellipse(mx, my2, 130, 80);
  }
  if (n > 250) {
    my3 += (miy3 - my3) / 20.0;
    noStroke();
    fill(255, 200, 100);
    ellipse(mx, my3, 40, 40);
    fill(0, 200, 100);
    ellipse(mx, my3 - 15, 9, 7);

  }

  if (n > 360) {
    for (let i = 0; i < 8; i++) {
      if (n > 370 + i * 6) {
        colorMode(HSB);
        fill(140 - 20 * i, 90, 100);
        noStroke();
        circle(mx + 20 + i * 10, my3, i * 1.5);
        circle(mx + 12 + i * 8, my3 - 12 - i * 8, i * 1.3);
        circle(mx, my3 - 20 - i * 10, i * 1.5);
        circle(mx - 12 - i * 8, my3 - 12 - i * 8, i * 1.3);
        circle(mx - 20 - i * 10, my3, i * 1.5);
      }
    }
  }


  for (let i = 0; i < cx.length; i++) {

    if (n <= 100) {
      tY = ty2;
    } else if (n > 100 && n <= 200) {
      tY = ty3;
    } else if (n > 200 && n <= 220) {
      tY = my3;
    } else if (n > 220 && n <= 250) {
      tY = my3;
    } else if (n > 250) {
      tY = my3;
    }

    if (n <= 150) {
      tX = x;
    } else if (n > 200) {
      tX = mx;
    }

    let kakudo = atan2(tY - cy[i], tX - cx[i])
    let hankei = 70;
    let cix = 300 + 200 * i + hankei * cos(kakudo);
    let ciy = 350 + hankei * sin(kakudo);
    cx[i] += (cix - cx[i]) / 10.0;
    cy[i] += (ciy - cy[i]) / 10.0;
    noStroke();
    fill(0);
    circle(cx[i], cy[i], crr[i]);

    if (n > 375) {
      fill(150);
      circle(cx[i] - 3, cy[i] + 3, crr[i] / 4);
    }
  }
}
