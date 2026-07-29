let dotX;
let dotY;
let r = 0;
let add = 1;
let c = 0;
let num = 0;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(RGB, 100);
  angleMode(DEGREES);
  noStroke();
  background(50);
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
  translate(width / 2, height / 2);
  dotX = width / 5 * cos(frameCount % 360);
  dotY = height / 4 * sin(num * frameCount % 360);
  /*  r += add;
    if(r >= 100){
      r = 100;
      add *= -1;
    }else if(r <= 0){
      r = 0;
      add *= -1;
    }
    */
  /*c += add;
   if(c >= 100){
     c = 100;
     add *= -1;
   }else if(c <= 0){
     c = 0;
     add *= -1;
   }
   print(c);
   */
  c = height * sin(frameCount);
  r = height / 4 * sin(frameCount) / 2;
  background(50, 10);
  fill(100);
  textSize(30);
  text("y = sin( " + num + " * frameCount % 360)",
    -width / 5, -height / 4 - 120);
  fill(c, 100);
  circle(dotX, dotY, r);

}

function mouseClicked() {
  num += 1;
}
