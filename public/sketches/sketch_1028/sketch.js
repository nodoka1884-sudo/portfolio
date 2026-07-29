//マトリックスの方の宣言
let retsuNum = 5;
let gyoNum = 5;

let mx = new Array(retsuNum * gyoNum);
let my = new Array(mx.length);
let mr = new Array(mx.length);
let leftX;
let topY;

let marginX = 100;
let marginY = 100;


let b; //brightness

//グラデーションの方の宣言

let gx;
let gy;
let gr;

//回る円
let ox;
let oy;
let r = 250;
let kakudo;
let oshita = false;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  leftX = width / 2 - marginX * (retsuNum - 1);
  topY = height / 2 - marginY * (gyoNum - 1);

  gx = width / 2;
  gy = height / 2;
  gr = (width / 2 - leftX);


  ox = width / 2;
  oy = height / 2;
  kakudo = PI * 2;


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
  background(20, 40, 90);  //背景色を指定して1回だけ塗る。

  noStroke();
  colorMode(HSB, 100);

  let x = ox + r * cos(kakudo);
  let y = oy + r * sin(kakudo);

  let xx = ox + r * 0.8 * cos(kakudo); //尻尾の付け根
  let yy = oy + r * 0.8 * sin(kakudo);

  //  erase();
  noStroke();
  fill(0, 100, 100);
  ellipseMode(RADIUS);
  if (oshita == true) {
    x = mouseX;
    y = mouseY
  }
  stroke(0);
  line(xx, yy, x, y);




  noStroke();
  ellipse(x, y, 20, 20);
  ellipseMode(CENTER);
  fill(100);
  ellipse(x + 5, y - 5, 10, 10); // Inner gray ellipse


  // kakudo = kakudo + 0.01;
  noStroke();
  //    noErase();


  //線形グラデーションを作成（引数は始点・終点）
  let gradient = drawingContext.createLinearGradient(
    width / 2, height / 2 - gr,
    width / 2, height / 2 + gr
  );
  //グラデーションの分岐ポイントを作る（引数はポイントの場所（0〜1）, 色）
  gradient.addColorStop(0, color(50, 100, 100));
  gradient.addColorStop(0.5, color(50, 55, 55));
  gradient.addColorStop(1, color(50, 10, 10));
  drawingContext.fillStyle = gradient;    //塗りにグラデーションを設定
  circle(gx, gy, gr);

  let kyori = dist(ox, oy, x, y);

  if (kyori > 450) {
    clear();
    background(20, 40, 90);  //背景色を指定して1回だけ塗る。

    fill(0);
    textSize(35);
    textAlign(CENTER, CENTER);
    text("きえるんだ。", ox, oy);
  } else {
    fill(0);
    textAlign(LEFT, CENTER);

    textSize(35);
    text("しっぽをひっぱると、", 300, 250);

  }
}


function mousePressed() {
  oshita = true;
}
function mouseReleased() {
  oshita = false;
  //  x = x + ((ox + r *cos(kakudo)-x) / 20.0;
}

function touchStarted() {
  oshita = true;
  return false;
}
function touchEnded() {
  oshita = false;
  return false;
}

function touchMoved() {

  return false;
}