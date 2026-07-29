/* フラクタル */
let step;   //ステップ数
let startAngle;  //初期角度
let addAngle = 0;   //1枝ごとに増える／減る角度
let startLength;    //初期長さ
let startX; //初期座標
let startY;
let scale;  //縮み具合


function setup() {
  colorMode(HSB);
  blendMode(OVERLAY);
  createCanvas(windowWidth, windowHeight);
  step = 14;
  startAngle = -PI / 2;
  startLength = windowHeight * 0.25;
  scale = 0.7;
  startX = width / 2;
  startY = height * 0.95;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  startLength = windowHeight * 0.25;
  startX = width / 2;
  startY = height * 0.95;
}

function draw() {
  background(0, 0, 0);
  branch(startX, startY, startLength, startAngle, step);

  //addAngle = mouseX / width * PI / 2;
  addAngle = PI / 12 * round(map(mouseX, 0, width, 0, 12));
  //addAngle = -PI/3*2;
}

function branch(x1, y1, curLength, curAngle, n) {
  noFill();
  strokeWeight(map(0.5 * n, 6, 0, 2, 0.5));
  let iro = map(360 / step * n, 360, 0, 340, 190);
  stroke(iro, 10 + n * 6, 90);
  let x2 = x1 + curLength * cos(curAngle);
  let y2 = y1 + curLength * sin(curAngle);
  line(x1, y1, x2, y2);

  if (n > 0) {
    branch(x2, y2, curLength * scale, curAngle + addAngle, n - 1);
    branch(x2, y2, curLength * scale, curAngle - addAngle, n - 1);

  }
}
