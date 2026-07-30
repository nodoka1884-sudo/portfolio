let slider;
let y;
let mojiX;
let mojiY;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  let cnv = createCanvas(DESIGN_W, DESIGN_H);
  cnv.parent('canvas-container');

  y = height - 100;
  slider = createSlider(0, 100, 0);
  slider.parent('canvas-container');
  slider.position(750, y);
  slider.style('width', '440px');

  slider.addClass('custom-slider');

  mojiX = width / 2;
  mojiY = height / 2;

  fitCanvasToWindow();
}

function fitCanvasToWindow() {
  const scaleFactor = min(windowWidth / DESIGN_W, windowHeight / DESIGN_H);
  const container = document.getElementById('canvas-container');
  container.style.transform = `scale(${scaleFactor})`;
  container.style.transformOrigin = 'center center';
}

function windowResized() {
  fitCanvasToWindow();
}

function draw() {
  colorMode(HSB, 100);
  let val = slider.value();
  background(0, 0, 100);
  noStroke();
  fill(10, 100 - val, val);

  beginShape();
  vertex(440, 180);
  vertex(width - 440, 180);
  vertex(width - 500, 1000);
  vertex(500, 1000);
  endShape(CLOSE);


  noStroke();
  fill(10, 0, 95);
  textFont("Zen Maru Gothic", 500);
  textAlign(CENTER, CENTER);
  textSize(60);
  text("珈琲", mojiX, mojiY - 25);
  fill(10, 0, 5);
  text("牛乳", mojiX, mojiY + 25);

}

