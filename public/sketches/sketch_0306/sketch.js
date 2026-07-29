let yoko = new Array(9)
let yoko2 = new Array(9)
let tate = new Array(12);
let en = new Array(yoko.length * tate.length);
let r = new Array(tate.length);
let x = new Array(yoko.length);
let y = new Array(tate.length);
let r2 = new Array(tate.length);
let x2 = new Array(yoko2.length);
let y2 = new Array(tate.length);
let margin = 255;
let margint = margin * 2 / 5;
let add = new Array(tate.length);
let add2 = new Array(tate.length);
let f = 0;

const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  for (let k = 0; k < yoko.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      x[k] = margin + (width - margin * 2) / (yoko.length + 1) * (k + 1);
      y[i] = margint + (height - margint * 2) / (tate.length + 1) * (i + 1);
      r[k] = 55;
      add[k] = 0.07;
    }
  }
  for (let k = 0; k < yoko2.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      x2[k] = margin + (width - margin * 2) / (yoko.length + 1) * (k + 1) + (width - margin * 2) / (yoko.length + 1) / 2;
      y2[i] = height - margint - (height - margint * 2) / (tate.length + 1) * (i + 1);
      r2[k] = 60;
      add2[k] = 0.07;

    }
  }
  colorMode(HSB);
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
  frameRate(30);
  background(0);  //背景色を指定して1回だけ塗る。
  noStroke();
  for (let k = 0; k < yoko.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      //fill(0,0,85);
      fill(0, 0, 30 + abs(r[k]));
      circle(x[k], y[i], r[k]);
      if (frameCount >= 15 + 10 * (k + 1)) {
        r[k] += add[k];
        if (abs(r[k]) > 55) {
          add[k] = add[k] * -1;
        }
      }
    }
  }

  for (let k = 0; k < yoko2.length; k++) {
    for (let i = 0; i < tate.length; i++) {
      if (y2[i] < height / 2) {
        f = 61;
        //  }else{
        //  f = 0;
      }
      fill(45, f, 20 + 0.5 * abs(r2[k]));
      //  fill(53,61,60);
      circle(x2[k], y2[i], r2[k]);
      if (frameCount >= 10 * (k + 1)) {
        r2[k] -= add2[k];
        if (abs(r2[k]) > 60) {
          add2[k] = add2[k] * -1;
        }
      }
    }
  }

  fill(45, 61, 50);
  textFont("HelveticaNeue-Bold");
  textAlign(LEFT, TOP)
  textSize(60);
  text("2021.03.07", margin + (width - margin * 2) / (yoko.length + 1) - 55 / 2, margint - 55);
  fill(230);
  textAlign(LEFT, TOP)
  textFont("HelveticaNeue-Light");

  textSize(13);
  text("ibaiba \niba", margin + (width - margin * 2) / (yoko.length + 1) - 55 / 2, height - margint + 5);
  text("shinyani tsukutta yo", width / 2 - 30, height - margint + 5);
  text("mou_nemui\nnemasu", margin + (width - margin * 2) - 90, height - margint + 5);

}
