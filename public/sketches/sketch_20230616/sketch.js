let xs = new Array(400);
let ys = new Array(xs.length);
let cs = new Array(xs.length);
let sWs = new Array(xs.length);



const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB);
  background(40, 5, 75);  //背景色を指定して1回だけ塗る。
  stroke(100);
  for (let i = 0; i < xs.length; i++) {
    xs[i] = width / 2 + random(-width / 20, width / 3);
    ys[i] = height / 2 + random(-height / 20, height / 3);
    cs[i] = color(random(50, 130), random(10, 70), random(20, 70));
    sWs[i] = random(0.5, 2);
  };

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
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] >= width / 2 && ys[i] >= height / 2) {
      stroke(40, 5, 75);
    } else {
      stroke(cs[i]);
    };
    strokeWeight(sWs[i]);
    point(xs[i], ys[i]);
    xs[i] = xs[i] + random(-5, 5);
    ys[i] = ys[i] + random(-5, 5);
    fill(0);
  };
}
