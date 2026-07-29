let csv;
let num;
let kafunData;
let graphs = new Array(5); //graphの数 5年分
let iro1 = "#1b5678"
let iro2 = "#62b066"
let iro3 = "#dbb036"
let iro4 = "#ff3319"
let iro5 = "#cacaca"


function preload() {
  csv = loadTable("kafun.csv", "csv", "header")
}

const DESIGN_W = 1920 * 0.75;
const DESIGN_H = 1200 * 0.75;

function setup() {
  colorMode(RGB);
  frameRate(130);
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  background(255);  //背景色を指定して1回だけ塗る。
  num = csv.getRowCount(); //データの行数
  kafunData = new Array(num);
  for (let i = 0; i < num; i++) {
    let row = csv.getRow(i); //i行目の列一列分をとる
    let date = row.getString("日付");
    let kfnH28 = row.getNum("H28");

    let kfnH29 = row.getNum("H29");
    let kfnH30 = row.getNum("H30");
    let kfnH31 = row.getNum("H31");
    let kfnR2 = row.getNum("R2");
    let kfnR3 = row.getNum("R3");
    //  print(date);
    kafunData[i] = new KafunData();
    kafunData[i].h28 = kfnH28;

    kafunData[i].h29 = kfnH29;
    kafunData[i].h30 = kfnH30;
    kafunData[i].h31 = kfnH31;
    kafunData[i].r2 = kfnR2;
    kafunData[i].r3 = kfnR3;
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
  let w = 9;
  let h = 50;
  let startX = 300;
  let shihyouX = startX + 670;
  let startY = 230;
  let shihyouY = startY - 70;

  let mojiX = startX - 80;
  let topY = startY - 20;
  let marginX = 10;
  let marginY = 100;
  let a = 0;
  a += (100 - 0) / 20.0;
  let a2 = 0;
  a2 += (50 - 0) / 30.0;
  noFill();
  stroke(180);
  strokeWeight(1.2);
  line(startX, topY, startX, startY + marginY * 5 + h);
  stroke(220);

  line(startX + marginX * 28, topY, startX + marginX * 28, startY + marginY * 5 + h);
  line(startX + marginX * (28 + 31), topY, startX + marginX * (28 + 31), startY + marginY * 5 + h);
  //10ごと
  stroke(240);
  strokeWeight(0.3);
  line(startX + marginX * 10, topY + 10, startX + marginX * 10, startY + marginY * 5 + h);
  line(startX + marginX * 20, topY + 10, startX + marginX * 20, startY + marginY * 5 + h);
  line(startX + marginX * 38, topY + 10, startX + marginX * 38, startY + marginY * 5 + h);
  line(startX + marginX * 48, topY + 10, startX + marginX * 48, startY + marginY * 5 + h);
  line(startX + marginX * 69, topY + 10, startX + marginX * 69, startY + marginY * 5 + h);
  line(startX + marginX * 79, topY + 10, startX + marginX * 79, startY + marginY * 5 + h);
  noStroke();

  fill(180);
  textFont("YuGo-Medium");
  textSize(11);
  textAlign(CENTER, CENTER);
  text("0", shihyouX, shihyouY - 10);
  text("10", shihyouX + 10, shihyouY - 10);
  text("30", shihyouX + 30, shihyouY - 10);
  text("50", shihyouX + 50, shihyouY - 10);
  text("100", shihyouX + 100, shihyouY - 10);
  text("(個/c㎥)", shihyouX + 200, shihyouY - 10);


  textSize(15);
  text("2月", startX, topY - 13);
  text("3月", startX + marginX * 28, topY - 13);
  text("4月", startX + marginX * (28 + 31), topY - 13);



  fill(200);
  textSize(13);
  text("10", startX + marginX * 10, topY);
  text("20", startX + marginX * 20, topY);
  text("10", startX + marginX * 38, topY);
  text("20", startX + marginX * 48, topY);
  text("10", startX + marginX * 69, topY);
  text("20", startX + marginX * 79, topY);

  textSize(24);
  textAlign(LEFT, CENTER);
  text("2016", mojiX, startY + h / 2);
  text("2017", mojiX, startY + h / 2 + marginY);
  text("2018", mojiX, startY + h / 2 + marginY * 2);
  text("2019", mojiX, startY + h / 2 + marginY * 3);
  text("2020", mojiX, startY + h / 2 + marginY * 4);
  text("2021", mojiX, startY + h / 2 + marginY * 5);

  textSize(13);
  textAlign(RIGHT, CENTER);

  text("データ：東京都福祉保健局", startX + marginX * 89, startY + marginY * 5 + h * 1.5);


  textFont("YuGo-Bold");
  textSize(25);
  fill(50);
  textAlign(LEFT, BOTTOM);
  text("小平市の飛散花粉数", mojiX, topY - 60);

  noStroke();
  fill(240, 237, 212, a);
  rect(shihyouX, shihyouY, 10, h / 8);
  fill(255, 203, 97, a);
  rect(shihyouX + 10, shihyouY, 20, h / 8);
  fill(255, 123, 9, a);
  rect(shihyouX + 30, shihyouY, 20, h / 8);
  fill(200, 30, 0, a);
  rect(shihyouX + 50, shihyouY, 50, h / 8);
  fill(100, 0, 0, a);
  rect(shihyouX + 100, shihyouY, 100, h / 8);

  for (let i = 0; i < num; i++) {
    if (frameCount > i) {
      let x = startX;
      let y = startY;

      if (kafunData[i].h28 < 10) {
        fill(240, 237, 212, a);
      } else if (kafunData[i].h28 >= 10 && kafunData[i].h28 < 30) {
        fill(255, 203, 97, a);
      } else if (kafunData[i].h28 >= 30 && kafunData[i].h28 < 50) {
        fill(255, 123, 9, a);
      } else if (kafunData[i].h28 >= 50 && kafunData[i].h28 < 100) {
        fill(200, 30, 0, a);
      } else if (kafunData[i].h28 > 100) {
        fill(100, 0, 0, a);
      } else {
        fill(230, a);
      }
      x += i * marginX;

      rect(x, y, w, h);
    }
  }

  for (let i = 0; i < num; i++) {
    if (frameCount > i) {
      let x = startX;
      let y = startY + marginY;

      if (kafunData[i].h29 < 10) {
        fill(240, 237, 212, a);
      } else if (kafunData[i].h29 >= 10 && kafunData[i].h29 < 30) {
        fill(255, 203, 97, a);
      } else if (kafunData[i].h29 >= 30 && kafunData[i].h29 < 50) {
        fill(255, 123, 9, a);
      } else if (kafunData[i].h29 >= 50 && kafunData[i].h29 < 100) {
        fill(200, 30, 0, a);
      } else if (kafunData[i].h29 > 100) {
        fill(100, 0, 0, a);
      } else {
        fill(230, a);
      }
      x += i * marginX;

      rect(x, y, w, h);
    }
  }
  for (let i = 0; i < num; i++) {
    if (frameCount > i) {

      let x = startX;
      let y = startY + marginY * 2;
      if (kafunData[i].h30 < 10) {
        fill(240, 237, 212, a);
      } else if (kafunData[i].h30 >= 10 && kafunData[i].h30 < 30) {
        fill(255, 203, 97, a);
      } else if (kafunData[i].h30 >= 30 && kafunData[i].h30 < 50) {
        fill(255, 123, 9, a);
      } else if (kafunData[i].h30 >= 50 && kafunData[i].h30 < 100) {
        fill(200, 30, 0, a);
      } else if (kafunData[i].h30 > 100) {
        fill(100, 0, 0, a);
      } else {
        fill(200, a);
      }
      x += i * marginX;

      rect(x, y, w, h);
    }
  }
  for (let i = 0; i < num; i++) {
    if (frameCount > i) {
      let x = startX;
      let y = startY + marginY * 3;
      if (kafunData[i].h31 < 10) {
        fill(240, 237, 212, a);
      } else if (kafunData[i].h31 >= 10 && kafunData[i].h31 < 30) {
        fill(255, 203, 97, a);
      } else if (kafunData[i].h31 >= 30 && kafunData[i].h31 < 50) {
        fill(255, 123, 9, a);
      } else if (kafunData[i].h31 >= 50 && kafunData[i].h31 < 100) {
        fill(200, 30, 0, a);
      } else if (kafunData[i].h31 > 100) {
        fill(100, 0, 0, a);
      } else {
        fill(220, a);
      }
      x += i * marginX;

      rect(x, y, w, h);
    }
  }
  for (let i = 0; i < num; i++) {
    if (frameCount > i) {

      let x = startX;
      let y = startY + marginY * 4;
      if (kafunData[i].r2 < 10) {
        fill(240, 237, 212, a);
      } else if (kafunData[i].r2 >= 10 && kafunData[i].r2 < 30) {
        fill(255, 203, 97, a);
      } else if (kafunData[i].r2 >= 30 && kafunData[i].r2 < 50) {
        fill(255, 123, 9, a);
      } else if (kafunData[i].r2 >= 50 && kafunData[i].r2 < 100) {
        fill(200, 30, 0, a);
      } else if (kafunData[i].r2 > 100) {
        fill(100, 0, 0, a);

      } else {
        fill(200, a);
      }
      x += i * marginX;

      rect(x, y, w, h);
    }
  }
  for (let i = 0; i < num; i++) {
    if (frameCount > i) {

      let x = startX;
      let y = startY + marginY * 5;
      if (kafunData[i].r3 < 10) {
        fill(240, 237, 212, a);
      } else if (kafunData[i].r3 >= 10 && kafunData[i].r3 < 30) {
        fill(255, 203, 97, a);
      } else if (kafunData[i].r3 >= 30 && kafunData[i].r3 < 50) {
        fill(255, 123, 9, a);
      } else if (kafunData[i].r3 >= 50 && kafunData[i].r3 < 100) {
        fill(200, 30, 0, a);
      } else if (kafunData[i].r3 >= 100 && kafunData[i].r3 < 1000) {
        fill(100, 0, 0, a);
      } else if (kafunData[i].r3 = 1000) {
        fill(240, a);
      } else {
        fill(240, a);
      }
      x += i * marginX;

      rect(x, y, w, h);
    }
  }
}

class KafunData {
  constructor() {
    this.h28 = 0;

    this.h29 = 0;
    this.h30 = 0;
    this.h31 = 0;
    this.r2 = 0;
    this.r3 = 0;

  }
}
