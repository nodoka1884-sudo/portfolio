let x = new Array(500);
let y = new Array(x.length);
let r = new Array(x.length);
let addX = new Array(x.length);
let addY = new Array(x.length);





const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  for (let i = 0; i < x.length; i++) {
    x[i] = random(width);
    y[i] = -0.1;
    addX[i] = random(-1, 1);
    addY[i] = random(0.05, 3);
    r[i] = random(0.5, 20);

  }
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
  background(0);  //背景色を指定して1回だけ塗る。
  //  colorMode(HSB);
  //fill(50,s,b);
  noStroke();


  for (let i = 0; i < x.length; i++) {
    colorMode(HSB, 100);
    let s = random(1, 100);
    let b = random(1, 100);

    fill(0, s, b, 100);

    x[i] = x[i] + addX[i];
    y[i] = y[i] + addY[i];

    circle(x[i], y[i], r[i]);

  }
}
