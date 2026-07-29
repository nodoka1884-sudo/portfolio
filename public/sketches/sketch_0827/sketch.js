let st = "ライスぺ\n終わりません";
let fSize = 10;//文字のサイズ



const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。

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
  background(0, 0, 0);
  fill(255, 150, 150);
  noStroke();
  textFont("YuMinchoStd-D");
  textAlign(CENTER, BOTTOM);
  textSize(fSize);
  text(st, width / 2, height / 2);  //文字、ｘ、ｙ　文字を書くための関数
  fSize = fSize + (100 - fSize) / 50.0;
}
