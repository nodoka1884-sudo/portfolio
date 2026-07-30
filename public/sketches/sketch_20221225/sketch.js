let cx;
let cy;


let angle = new Array(8);
let kakudos = new Array(9);

let hue = new Array(angle.length);
let takasa = new Array(angle.length);
let teihen = new Array(angle.length);
let s1X; //三角の点1のx
let s1Y;
let s2X; //三角の点2のx
let s2Y;
let s3X; //三角の点3のx
let s3Y;

let kyojus = new Array(angle.length);
let kyoju = new Array(angle.length);
let tx = new Array(angle.length);
let ty = new Array(angle.length);
let tr = 0;


let muki = new Array(angle.length);
let hayasa;
let iHayasa;
let iHayasa2;

let oshita = false;

let buttonW;
let buttonH;
let buttonX1;
let buttonX2;
let buttonY;
let iro;


const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  cx = width / 2;
  cy = height / 2;
  buttonW = 240;
  buttonH = 160;
  buttonX1 = 60;
  buttonX2 = width - 60 - buttonW;
  buttonY = 50;
  tr = min(width, height) * 0.25;

  for (let i = 0; i < angle.length; i++) {
    angle[i] = 2 * PI / angle.length * i;
    takasa[i] = 90;
    teihen[i] = 40;
    tx[i] = cx + tr * cos(angle[i] + PI / angle.length);
    ty[i] = cy + tr * sin(angle[i] + PI / angle.length);
  }
  for (let i = 0; i < kakudos.length; i++) {
    kakudos[i] = 2 * PI / angle.length * i;

    hue[i] = 360 / hue.length * i + 10;
  }

  for (let i = 0; i < kyojus.length; i++) {
    kyoju[i] = new Kyoju();
  }
  kyoju[0].name = "いしづか";
  kyoju[1].name = "さいとう";
  kyoju[2].name = "しらい";
  kyoju[3].name = "きたざき";
  kyoju[4].name = "てらやま";
  kyoju[5].name = "なかの";
  kyoju[6].name = "おおた";
  kyoju[7].name = "ふるかた";

  hayasa = 0.05;
  iHayasa = 0;
  iHayasa2 = 0.2;

  colorMode(HSB);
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
  background(0, 0, 50);  //背景色を指定して1回だけ塗る。

  noStroke();
  if (mouseX > buttonX1 && mouseX < buttonX1 + buttonW && mouseY > height - (buttonY + buttonH) && mouseY < height - (buttonY + buttonH) + buttonH) {
    fill(200, 40, 100);
  } else {
    fill(0, 0, 100);
  }

  rect(buttonX1, height - (buttonY + buttonH), buttonW, buttonH);

  if (mouseX > buttonX2 && mouseX < buttonX2 + buttonW && mouseY > height - (buttonY + buttonH) && mouseY < height - (buttonY + buttonH) + buttonH) {
    fill(10, 40, 100);
  } else {
    fill(0, 0, 100);
  }

  rect(buttonX2, height - (buttonY + buttonH), buttonW, buttonH);
  fill(0, 0, 0);
  textSize(36);
  textFont("HelveticaNeue-Medium");

  textAlign(CENTER, CENTER);
  text("START", buttonX1 + buttonW / 2, height - (buttonY + buttonH / 2));
  text("STOP", buttonX2 + buttonW / 2, height - (buttonY + buttonH / 2));
  //print(buttonH);

  for (let i = 0; i < angle.length; i++) {

    s1X = cx + takasa[i] * cos(angle[i]); //三角の点1のx
    s1Y = cy + takasa[i] * sin(angle[i]);
    s2X = cx + teihen[i] * cos(angle[i] - PI / 6); //三角の点2のx
    s2Y = cy + teihen[i] * sin(angle[i] - PI / 6);
    s3X = cx + teihen[i] * cos(angle[i] + PI / 6); //三角の点3のx
    s3Y = cy + teihen[i] * sin(angle[i] + PI / 6);

    angle[i] = angle[i] + hayasa;

  }

  muki = atan2(cy - s1Y, cx - s1X) + 3.14;
  if (oshita == true) {
    hayasa += (iHayasa - hayasa) / 100.0;
  } else if (oshita == false) {
    hayasa += (iHayasa2 - hayasa) / 100.0;
  }

  for (let i = 0; i < kakudos.length; i++) {
    noStroke();
    let bri;
    if (muki > kakudos[i] && muki < kakudos[i + 1]) {
      bri = 100;
    } else {
      bri = 20;
    }
    fill(hue[i], bri, 90);
    arc(cx, cy, min(width, height) * 0.8, min(width, height) * 0.8, kakudos[i], kakudos[i + 1]);
  }
  for (let i = 0; i < angle.length; i++) {
    strokeWeight(2);
    stroke(0, 0, 100);
    fill(0, 100, 100);

    beginShape(TRIANGLES);

    vertex(s2X, s2Y);
    vertex(s1X, s1Y);

    vertex(s3X, s3Y);

    endShape();

    if (muki > kakudos[i] && muki < kakudos[i + 1]) {
      iro = 100;
    } else {
      iro = 0;
    }

    noStroke();
    fill(0, 0, iro);
    textSize(36);
    textFont("HiraginoSans-W4");
    textAlign(CENTER, CENTER);
    text(kyoju[i].name, tx[i], ty[i]);

  }
}

function handleTap() {
  //  hayasa = 0;
  rect(buttonX1, height - (buttonY + buttonH), buttonW, buttonH);
  rect(buttonX2, height - (buttonY + buttonH), buttonW, buttonH);

  if (oshita == false && mouseX > buttonX2 && mouseX < buttonX2 + buttonW && mouseY > height - (buttonY + buttonH) && mouseY < height - (buttonY + buttonH) + buttonH) {
    oshita = true;
  } else if (oshita == true
    && mouseX > buttonX1 && mouseX < buttonX1 + buttonW && mouseY > height - (buttonY + buttonH) && mouseY < height - (buttonY + buttonH) + buttonH) {
    oshita = false;
  }
}

function touchStarted() {
  //console.log("タッチされました");
  handleTap()
  return false;
}

function mouseClicked() {
  handleTap()
}
