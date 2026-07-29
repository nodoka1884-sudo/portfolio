let kaiten = false;
let kakudo = new Array(15);
let kakudo2 = new Array(9);
let kakudo3 = new Array(12);


let kuruX = 0;
let kuruY = 0;
let kuruR = new Array(kakudo.length);
let kuruR2 = 150;
let kuruR3 = 225;



const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  for (let i = 0; i < kakudo.length; i = i + 1) {
    kakudo[i] = 2 * PI / float(kakudo.length) * i;
    kuruR[i] = random(63, 75);
  }
  kuruX = width / 2;
  kuruY = height / 2;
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
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。
  noStroke();
  let maruX = 0;
  let maruY = 0;
  for (let i = 0; i < kakudo.length; i = i + 1) {
    maruX = kuruX + kuruR[i] * cos(kakudo[i]);
    maruY = kuruY + kuruR[i] * sin(kakudo[i]);

    if (kaiten == true) {
      //  background(255, 0, 0);
      //idoMaruIR = 5;
      kakudo[i] += 0.04;
      fill(200, 0, 255);  //塗りの色を指定
      noStroke();
      ellipse(maruX, maruY, 15, 15);     //円を描画する
      strokeWeight(3);
      stroke(200, 0, 255);
      line(kuruX, kuruY, maruX, maruY);

    } else {
      let kuruAlpha = 150;
      //kakudo.kuruAlpha =50;
      fill(100, 100, 100, kuruAlpha);
    }
    ellipse(kuruX, kuruY, 85, 85);
    noFill();

  }

  if (kaiten == true) {
    kuruX = kuruX + (mouseX - kuruX) / 40.0;
    kuruY = kuruY + (mouseY - kuruY) / 40.0;
  }
}

function mousePressed() {
  kaiten = true;
}
function mouseReleased() {
  kaiten = false;
}
function touchStarted() {
  kaiten = true;

  return false;
}
function touchEnded() {
  kaiten = false;

  return false;
}