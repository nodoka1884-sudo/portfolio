let x = 0;
let y = 0;
let span = 18;



const DESIGN_W = 899;
const DESIGN_H = 720;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(150);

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
  stroke(random(10, 255));
  strokeWeight(random(1, 6));

  if (random(1) > 0.5) {

    line(x, y, x + span, y + span);
  } else {

    line(x + span, y, x, y + span);
  }
  x += span;

  if (x >= windowWidth) {
    y += span;
    x = 0;
  }
}

