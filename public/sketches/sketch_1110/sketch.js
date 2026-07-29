let kakudo = 0;
let r;

const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(10, 20, 20);  //背景色を指定して1回だけ塗る。
  colorMode(HSB, 360, 100, 100, 100);
  blendMode(BLEND);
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
  translate(width / 2 + sin(kakudo) * 100, height / 2 + cos(kakudo) * 100);
  noFill();
  strokeWeight(0.2);
  stroke(map(kakudo % 360, 0, 360, 170, 300), 90, 100, 90);
  r = 0 + kakudo / 2;
  rotate(kakudo);
  beginShape();
  for (let i = 0; i < 360; i = i + 360 / 5) {
    let ex = r * sin(i);
    let ey = r * cos(i);
    vertex(ex, ey)
  }
  endShape(CLOSE);
  kakudo += 1;
}
