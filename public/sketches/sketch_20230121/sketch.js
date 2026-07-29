
const DESIGN_W = 800;
const DESIGN_H = DESIGN_W;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB, 100);
  //blendMode(LIGHTEST);
  background(10, 0, 10);
  strokeWeight(0.1);
  //createLoop({duration:5, gif:true})
  pos = []
  for (let i = 0; i < 5000; i++) {
    pos[i] = { x: random(DESIGN_W), y: random(DESIGN_W), h: random(5, 55) }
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
  for (let i = 0; i < pos.length; i++) {
    point(pos[i].x, pos[i].y)

    let dx = 0.5 - noise(pos[i].x * 0.01, pos[i].y * 0.01, 8.8);
    let dy = 0.5 - noise(pos[i].x * 0.008, pos[i].y * 0.01, 7.2);
    //noise...0〜1を返す
    stroke(pos[i].h, 55, 55, 10);

    pos[i].x += dx;
    pos[i].y += dy;
  }
}
