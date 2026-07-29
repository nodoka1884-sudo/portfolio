const color_pat = ["#fec5bb", "#fcd5ce", "#fae1dd", "#f8edeb", "#e8e8e4", "#d8eadc", "#ece4db", "#ffe5d9", "#c89f9c", "#fec89a", "#bee3db"];




const DESIGN_W = 800;
const DESIGN_H = DESIGN_W;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(random(color_pat));
  obj = []
  for (let i = 0; i < 100; i++) {
    obj[i] = {
      x: random(DESIGN_W), y: random(DESIGN_W),
      mode: random([0, 1]),//配列の中から1つランダムで選ぶ
      color: random(color_pat)
    };
  }
  frameRate(10);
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

let d = 14;

function draw() {
  for (let i = 0; i < obj.length; i++) {
    let x_next, y_next;
    if (obj[i].mode == 0) {
      x_next = obj[i].x + cos(random([-PI / 4, PI / 4])) * d;
      y_next = obj[i].y + sin(random([-PI / 4, PI / 4])) * d;
    } else {
      x_next = obj[i].x - cos(random([-PI / 4, PI / 4])) * d;
      y_next = obj[i].y - sin(random([-PI / 4, PI / 4])) * d;
    };
    stroke(obj[i].color);
    strokeWeight(random(0.5, 12));
    line(obj[i].x, obj[i].y, x_next, y_next);
    obj[i].x = x_next;
    obj[i].y = y_next;
    if (random() < 0.7) {
      obj[i].mode = random([0, 1]);
    };
  }

}