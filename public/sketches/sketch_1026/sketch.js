let ox;
let oy;
let r = 0;
let kakudo;
let nuri;
let oshita = false;
let h = 0;
let enR = 10;



const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。

  //  x = random(0,100);
  ox = width / 2;
  oy = height / 2;
  kakudo = PI * 2;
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
  r = r + 0.3;
  enR = enR + 0.4;

  //nuri = 255;
  //nuri = 255 - x * 0.2;
  let x = ox + r * cos(kakudo);
  let y = oy + r * sin(kakudo);


  if (oshita == false) {
    colorMode(RGB);
    noFill();
    stroke(0, 0, 0, 30);
    //line(ox,oy,x,y);
  } else {

  }

  h = h + 1;
  if (h == 360) {
    h = 0;
  }
  noStroke();
  colorMode(HSB);

  fill(h, 50, 80, 50);
  ellipse(x, y, enR, enR);
  kakudo = kakudo + 0.05;



}
function mousePressed() {
  oshita = true;
}
function mouseReleased() {
  oshita = false;
}
