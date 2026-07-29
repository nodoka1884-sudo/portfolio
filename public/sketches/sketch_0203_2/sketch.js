let step;   //ステップ数
let startAngle;  //初期角度
let addAngle = 0;   //1枝ごとに増える／減る角度
let startLength;    //初期長さ
let startX; //初期座標
let startY;
let scale;  //縮み具合
let bunsetsu;


function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB);

  step = 4;
  startAngle = PI / 3 * 2;
  startLength = width / 20;
  scale = 0.9;
  startX = width / 2;
  startY = height / 2;
  bunsetsu = 3;
}

function windowResized() {
  createCanvas(windowWidth, windowHeight);
  startLength = width / 20;

  startX = width / 2;
  startY = height / 2;
}

function draw() {
  background(0);
  let kai = 6;
  let angle = PI * 2 / kai;
  for (let i = 0; i < kai; i++) {
    let oX = width / 2 + startLength / 2 * cos(angle * i);
    let oY = height / 2 + startLength / 2 * sin(angle * i);

    branch(oX, oY, startLength, startAngle + angle * (i + 1), step);
  }

  //addAngle = PI / 4;
  addAngle += 0.01;

  //startAngle += 0.01;
}

function branch(x1, y1, curLength, curAngle, n) {
  noFill();
  stroke(210 - n * 5, 46 - n * 5, 50 + n * 12);
  strokeWeight(0.5 + n);

  let xO = x1 + curLength * cos(curAngle);
  let yO = y1 + curLength * sin(curAngle);
  line(x1, y1, xO, yO);

  let kyoriX = xO - x1;
  let kyoriY = yO - y1;

  let xT1 = x1 + kyoriX / bunsetsu;
  let yT1 = y1 + kyoriY / bunsetsu;

  let xT2 = x1 + (kyoriX / bunsetsu) * 2;
  let yT2 = y1 + (kyoriY / bunsetsu) * 2;

  let xoT = xT1 + curLength * cos(curAngle);
  let yoT = yT1 + curLength * sin(curAngle);

  let xoT2 = xT2 + curLength * cos(curAngle);
  let yoT2 = yT2 + curLength * sin(curAngle);

  line(xT1, yT1, xoT, yoT);


  let p = map(n, 0, step - 1, 0.5, 0); //probability



  if (n > 0) {

    branch(xoT, yoT, curLength * scale, curAngle, n - 1);
    branch(xoT, yoT, curLength * (scale / 2), curAngle + addAngle / 2, n - 1);
    branch(xoT, yoT, curLength * (scale / 2), curAngle - addAngle / 2, n - 1);
    branch(xoT2, yoT2, curLength * scale, curAngle, n - 1);
    branch(xoT2, yoT2, curLength * (scale / 2), curAngle + addAngle / 2, n - 1);
    branch(xoT2, yoT2, curLength * (scale / 2), curAngle - addAngle / 2, n - 1);

  }
}
