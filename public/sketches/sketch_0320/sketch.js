let x;
let y;


const DESIGN_W = 800;
const DESIGN_H = 800;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H); // 内部解像度は固定のまま
  fitCanvasToWindow();
  colorMode(HSB, 360, 100, 100, 100);
  blendMode(LIGHTEST);
  background(0, 0, 8);  //背景色を指定して1回だけ塗る。
  x = 0;
  y = 0;
  //  r = 100;
  angleMode(DEGREES);
  //frameRate(30);
  for (let i = 0; i < 1000; i++) {
    stroke(0, 0, 80, 30);
    strokeWeight(1);
    point(random(width), random(height));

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
  stroke(0, 0, 80, 90);
  strokeWeight(1);
  line(0, 0, 0, -height / 2);
  //  noLoop();
  translate(width / 2, height / 2);
  let sw = sin(frameCount * 4);
  let r = map(sw, -1, 1, -width / 5, width / 5)
  y = sin(frameCount) * r;
  x = cos(frameCount) * r;
  rotate(frameCount / 6);
  stroke(random(0, 50), 100, 100, random(0, 50));
  strokeWeight(18 - abs(dist(0, 0, x, y)) / 10);
  point(x, y);




  stroke(0, 0, 100, 30);
  //  line(x,y,0,0);
}
