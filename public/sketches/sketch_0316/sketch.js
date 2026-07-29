let angle = 0;





const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H); // 内部解像度は固定のまま
  colorMode(HSB);
  blendMode(LIGHTEST);
  background("#1d1d1d");
  //  angle = 0;
  frameRate(45);
  angleMode(DEGREES);

  fitCanvasToWindow();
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
  push();
  translate(width / 2, height / 2);

  let r = 100;
  //  let kakudo = noise(0,1)*10;
  let x = r * cos(angle / 7);
  let y = r * sin(angle / 11);
  let n = noise(frameCount / 20);
  let h = map(n, 0, 1, 40, 80);
  let s = map(n, 0, 1, 50, 100);
  let a = map(n, 0, 1, 5, 30);

  push();

  translate(x, y);

  rotate(angle / 3);
  strokeWeight(0.5);
  stroke(h, s, 90, a);
  line(x, y, x + 40, y + 100);

  pop();

  angle = angle + 7;
  //print(h);

}
