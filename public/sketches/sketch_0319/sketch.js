let x = new Array(150);
let y = new Array(x.length);
let r = new Array(x.length);
let oR = new Array(x.length);

let enR = new Array(x.length);
let n = new Array(x.length);
let hensuu = new Array(x.length);
let h = new Array(x.length);
let angle = 0;
let addAngle = 0.01;
let oshita = false;


const DESIGN_W = 1920 * 0.8;
const DESIGN_H = 1200 * 0.8;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H); // 内部解像度は固定のまま
  fitCanvasToWindow();
  colorMode(HSB, 360, 100, 100, 100);
  frameRate(30);

  for (let i = 0; i < x.length; i++) {
    n[i] = 0;
    enR[i] = int(random(3, 31));
    r[i] = map(noise(i), 0, 1, 150, 380);
    h[i] = map(random(i), 0, i, 0, 50);
  }
}

function windowResized() {
  fitCanvasToWindow(); // resizeCanvasは呼ばない
}

function fitCanvasToWindow() {
  const scaleFactor = min(windowWidth / DESIGN_W, windowHeight / DESIGN_H);
  const cnv = document.querySelector('canvas');
  cnv.style.width = (DESIGN_W * scaleFactor) + 'px';
  cnv.style.height = (DESIGN_H * scaleFactor) + 'px';
}


function draw() {
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。

  for (let i = 0; i < x.length; i++) {
    if (keyIsPressed == false) {
      oR[i] = map(noise(i), 0, 1, 20, 500);
    } else {
      oR[i] = 250;
    }
    r[i] += (oR[i] - r[i]) / 20.0;
    n[i] = n[i] + 0.01;
    hensuu[i] = noise(n[i]);
    x[i] = width / 2 + r[i] * cos(angle);
    y[i] = height / 2 + r[i] * sin(angle);
    angle = map(noise(i), 0, 0.5, 0, 2 * PI);
    angle = angle + addAngle;
    print(keyIsPressed);
    addAngle += 0.00009;
    noFill();
    //  line(width/2,height/2,x[i],y[i]);

    //let d = dist(x[i],y[i],x[i+2],y[i+2]);
    if (enR[i] == enR[i + 1]) {
      strokeWeight(1.8);
      stroke(0, 0, 100);
    } else if (enR[i] < enR[i + 1]) {
      strokeWeight(0.9);
      stroke(0, 0, 50);
    } else {
      strokeWeight(0);
      stroke(0, 0, 0);
    }


    if (oshita == true) {
      line(x[i], y[i], x[i + 1], y[i + 1]);
    }
    fill(h[i], 80, 100, 90);
    noStroke();
    ellipse(x[i], y[i], enR[i], enR[i]);

  }
}

function handleTap() {
  if (oshita == false) {
    oshita = true;
  } else if (oshita == true) {
    oshita = false;
  }
}

function touchStarted() {
  //console.log("タッチされました");
  handleTap()
  return false;
}



function mousePressed() {
  handleTap()
}
