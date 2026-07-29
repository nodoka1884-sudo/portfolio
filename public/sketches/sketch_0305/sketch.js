let yoko = new Array(8)
let yoko2 = new Array(7)
let tate = new Array(12);
let en = new Array(yoko.length * tate.length);
let r = new Array(tate.length);
let x = new Array(yoko.length);
let y = new Array(tate.length);
let r2 = new Array(tate.length);
let x2 = new Array(yoko2.length);
let y2 = new Array(tate.length);
let margin = 200;
let margint = margin / 5 * 3;
let heru = 0;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  for (let k = 0; k < yoko.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      x[k] = margin + (width - margin * 2) / (yoko.length + 1) * (k + 1);
      y[i] = margint + (height - margint * 2) / (tate.length + 1) * (i + 1);
      r[i] = 60;
    }
  }
  for (let k = 0; k < yoko2.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      x2[k] = margin + (width - margin * 2) / (yoko.length + 1) * (k + 1) + (width - margin * 2) / (yoko.length + 1) / 2;
      y2[i] = height - margint - (height - margint * 2) / (tate.length + 1) * (i + 1);
      r2[i] = 45;
    }
  }
  heru = 0.05;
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
  for (let k = 0; k < yoko.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      fill(230);
      circle(x[k], y[i], r[i]);
      if (frameCount >= 35 + 10 * (i + 1)) {
        r[i] -= 0.04;
        if (r[i] <= 0) {
          r[i] = 60;
        }
      }
    }
  }
  for (let k = 0; k < yoko2.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      fill(210, 176, 113);

      circle(x2[k], y2[i], r2[i]);
      if (frameCount >= 10 * (i + 1)) {
        r2[i] -= 0.04;
        if (r2[i] <= 0) {
          r2[i] = 45;
        }
      }
    }
  }
  fill(210, 176, 113);
  textFont("HelveticaNeue-Medium");
  textAlign(LEFT, TOP)
  textSize(60);
  text("2021.03.06", margin + (width - margin * 2) / (yoko.length + 1) - 30, margint - 65);
  fill(230);
  textAlign(LEFT, TOP)

  textSize(10);
  text("ibaiba \niba", margin + (width - margin * 2) / (yoko.length + 1) - 30, height - margint + 10);
  text("shinyani tsukutta yo", margin + (width - margin) / 3 + 65, height - margint + 10);
  text("mou_nemui\nnemasu", margin + (width - margin) / 3 * 2 + 70, height - margint + 10);
}
