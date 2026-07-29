let columns = 90; //横の個数
let rows = 90;//縦の個数
let squares = new Array(columns * rows);
let nagasa = 7;
let margin = nagasa / 5;


const DESIGN_W = 1920 * 0.8;
const DESIGN_H = 1200 * 0.8;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(200);
  let haba = nagasa * columns + margin * columns - 1;
  let startX = width / 2 - haba / 2;
  let startY = height / 2 - haba / 2;
  let yoko = 0;
  let tate = 0;
  for (let i = 0; i < squares.length; i++) {
    squares[i] = new Square();
    squares[i].x = startX + nagasa * yoko + margin * (i % columns);
    squares[i].y = startY + nagasa * tate + margin * tate;
    yoko += 1;
    if (yoko >= columns) {
      yoko = 0;
      tate += 1;
    }
    tateNum = floor(i / columns);
    yokoNum = i % columns;
    let num = random(0, 1);
    if (num < 0.06) {
      squares[i].isAlive = true;
    } else {
      squares[i].isAlive = false;
    }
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
  frameRate(6);
  noStroke();
  for (let i = 0; i < squares.length; i++) {
    if (squares[i].isAlive == true) {
      fill(255);
    } else {
      fill(0);
    }
    square(squares[i].x, squares[i].y, nagasa);
    //  print(squares[i]);

  }
  change();
}

function change() {
  //clear();
  for (let i = 0; i < squares.length; i++) {
    let aliveCount = 0;
    //左上
    if (squares[i - (columns + 1)] && squares[i - (columns + 1)].isAlive) {
      aliveCount++;
    }
    //上
    if (squares[i - (columns)] && squares[i - (columns)].isAlive) {
      aliveCount++;
    }
    //右上
    if (squares[i - (columns - 1)] && squares[i - (columns - 1)].isAlive) {
      aliveCount++;
    }
    //左
    if (squares[i - 1] && squares[i - 1].isAlive) {
      aliveCount++;
    }
    //右
    if (squares[i + 1] && squares[i + 1].isAlive) {
      aliveCount++;
    }
    //左下
    if (squares[i + (columns - 1)] && squares[i + (columns - 1)].isAlive) {
      aliveCount++;
    }
    //下
    if (squares[i + columns] && squares[i + columns].isAlive) {
      aliveCount++;
    }
    //右下
    if (squares[i + (columns + 1)] && squares[i + (columns + 1)].isAlive) {
      aliveCount++;
    }
    print(aliveCount);

    if (squares[i].isAlive == false && aliveCount == 3) {
      squares[i].isAlive = true;
    }
    if (squares[i].isAlive == true && aliveCount == 2 || aliveCount == 3) {
      squares[i].isAlive = true;
    }
    if (squares[i].isAlive == true && aliveCount <= 1) {
      squares[i].isAlive = false;
    }
    if (squares[i].isAlive == true && aliveCount >= 4) {
      squares[i].isAlive = false;
    }
  }

}
