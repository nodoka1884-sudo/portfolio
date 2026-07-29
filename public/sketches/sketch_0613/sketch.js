let w;
let h;
let margin = 200;
let cnv;

const DESIGN_W = 800;
const DESIGN_H = 800;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(HSB);
  angleMode(DEGREES);
  w = width - margin * 2;
  h = height - margin * 1.5;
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
  background(0, 0, 10);
  //  push();
  translate(margin, margin * 0.75);
  stroke(0, 0, 100);
  strokeWeight(1.1);

  fill(0, 0, 10);
  for (let i = 0; i <= h; i += h / 60) {
    beginShape();
    for (let j = 0; j <= w; j++) {
      let kyori = abs(j - w / 2);//中心からの距離の絶対値
      let kakudo = map(kyori, 0, w / 2, 0, 90);//中心から遠いほど90に近い
      let yure = map(sin(kakudo), 0, 1, h / 5, h / 100);
      //kakudoが90に近い＝sin波の起伏が激しい＝1に近いほど、yureの幅を小さくする
      let n = noise(i / 25, j / 50, frameCount / 180);
      //ｘ、ｙ、時間？でぶれさせてる
      n = map(n * n, 0, 1, -0.05, 0.9);
      //そのnoiseを２乗して正の数にして、それを改めて規定の幅にする。上に偏る
      let y = i - n * yure;
      //各列のy座標であるiから揺れの分だけ引く
      vertex(j, y);
    }
    endShape();
  }
  //  pop();

}
