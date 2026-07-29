let angle = 0

const DESIGN_W = 600;
const DESIGN_H = 600;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB, 360, 100, 100, 100);
  angleMode(DEGREES);
  background("#EDE7E3");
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

  //push();
  translate(width / 2, height / 2);

  let r = 50;
  let x = cos(angle / 3) * r;
  let y = sin(angle / 5) * r;
  let n = noise(frameCount / 30);
  let s = map(n, 0, 1, 80, 100);
  let a = map(n, 0, 1, 20, 80);

  //push();
  translate(x, y);
  rotate(angle / 3);

  stroke(0, s, 60, a);
  line(x, y, x + 30, y + 30);

  //pop();

  angle = angle + 10;
}

//push()とpop()をコメントアウトしても変わらなかった
