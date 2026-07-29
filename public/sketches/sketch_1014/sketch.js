let retsuNum = 50;
let gyoNum = 50;


let x = new Array(retsuNum * gyoNum);
let y = new Array(x.length);
let r = new Array(x.length);
let ix = new Array(x.length);
let iy = new Array(x.length);
let ir = new Array(x.length);

let shikiso = new Array(x.length);
let saido = new Array(x.length);
let tomeido = new Array(x.length);


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(0);


  for (let i = 0; i < x.length; i = i + 1) {
    let marginX = 15;
    let marginY = 15;
    let totalW = (retsuNum - 1) * marginX;    //合計の横幅を計算する
    let totalH = (gyoNum - 1) * marginY;      //合計の縦幅を計算する
    let leftX = width / 2 - totalW / 2;       //一番左上の円のx座標を計算する
    let topY = height / 2 - totalH / 2;       //一番左上の円のy座標を計算する
    let gyo = floor(i / retsuNum);    //iの値を1行あたりの列数（retsuNum）で割って、floor()関数で小数点以下を切り捨てると現在の行番号が出る。
    let retsu = i % retsuNum;
    x[i] = leftX + marginX * retsu;
    y[i] = topY + marginY * gyo;
    r[i] = 5;
    ir[i] = 50;
    shikiso[i] = 100;
    saido[i] = 0;
    tomeido[i] = 10;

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
  for (let i = 0; i < x.length; i = i + 1) {
    colorMode(HSB);

    let kyori = dist(x[i], y[i], mouseX, mouseY);
    if (kyori < r[i]) {
      r[i] = r[i] + (ir[i] - r[i]) / 30.0;
      let gyo = floor(i / retsuNum);    //iの値を1行あたりの列数（retsuNum）で割って、floor()関数で小数点以下を切り捨てると現在の行番号が出る。
      let retsu = i % retsuNum;

      shikiso[i] = 255 / gyoNum * gyo;
      saido[i] = 255 / retsuNum * retsu;
      tomeido[i] = 255;

    }
    fill(shikiso[i], saido[i], tomeido[i]);  //塗りの色を指定
    noStroke();
    circle(x[i], y[i], r[i] * 2);
  }
}
