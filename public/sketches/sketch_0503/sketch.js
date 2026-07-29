let kEn = new Array(18);
let oEn = new Array(3);
let cx = 0;
let cy = 0;

let r = 22;
let kakudo = 0;
let add = 0;
let add2 = 0;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB);
  background("#E1E5E0");  //背景色を指定して1回だけ塗る。
  cx = width / 2;
  cy = height / 2;
  frameRate(20);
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
  //stroke(0);
  //fill(100)
  noStroke();


  for (let i = 0; i < kEn.length; i++) {
    if (i % 2 == 1) {
      fill("#142C38");
      /*  cx= cx + r * sin(kakudo);
      cy= cy + r * cos(kakudo);
      kakudo += 0.006;
      */

      cx = cx - 18 + add;
      cy = cy - 18 + add;
      add += add2;

      let x = r * sin(PI / 4);
      let y = r * cos(PI / 4);
      if (add > x + 3) {
        add2 -= 0.0004;
      } else {
        add2 += 0.0004;

      }

    } else {
      cx = width / 2;
      cy = height / 2;
      fill("#FC3294");
    }
    circle(cx, cy, 540 - i * 30);
  }

}
