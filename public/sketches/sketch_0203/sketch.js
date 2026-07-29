/* フラクタル */
let step;   //ステップ数
let startAngle;  //初期角度
let addAngle = 0;   //1枝ごとに増える／減る角度
let startLength;    //初期長さ
let startX; //初期座標
let startY;
let rScale;  //縮み具合
let lScale;  //縮み具合
let kakudo;

function setup() {
  createCanvas(windowWidth, windowHeight);
  step = 6;
  startAngle = -PI / 3;
  //startAngle2 = -PI/2;
  startLength = windowWidth / 20;
  rScale = 0.85;
  lScale = 0.6;
  startX = width / 2;
  startY = height / 2;
  kakudo = 2 * PI / step;
  addAngle = PI / 3 * 4;
}

function windowResized() {
  createCanvas(windowWidth, windowHeight);
  startLength = windowWidth / 10;
  startX = width / 2;
  startY = height / 2;
}


function draw() {
  background(0);
  for (let i = 0; i < step; i++) {
    let oX = width / 2 + startLength / 2 * cos(kakudo * i);
    let oY = height / 2 + startLength / 2 * sin(kakudo * i);
    branch(oX, oY, startLength, startAngle + kakudo * (i + 1), step);
  }
  addAngle += 0.004;

  //kakudo =kakudo* 1.001;
}

function branch(x1, y1, curLength, curAngle, n) {
  noFill();
  stroke(255);
  strokeWeight(1);
  let x2 = x1 + curLength * cos(curAngle);
  let y2 = y1 + curLength * sin(curAngle);
  line(x1, y1, x2, y2);
  //circle(x2,y2,10*n^2);
  if (n > 0) {
    branch(x2, y2, curLength * rScale, curAngle + addAngle, n - 1);

    branch(x2, y2, curLength * lScale, curAngle - addAngle, n - 1);
  }
}
