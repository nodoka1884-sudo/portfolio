let yoko;
let tate;
let haba;
let w = 0;
let h = 0;
let startX;
let startY;
let hakoX = new Array(yoko);
let hakoW = new Array(yoko);
let hakoY = new Array(tate);
let hakoH = new Array(tate);
let mode = 0;
let marginTX;
let marginTY;

let mojis = new Array(3);
let st = new Array(mojis.length);
let mojiW = new Array(mojis.length);
let mojiH = new Array(mojis.length);
let mojiT = new Array(mojis.length);
let mojiF = new Array(mojis.length);
let as = new Array(mojis.length);
let ds = new Array(mojis.length);

let rW;
let asR;    //アセント（ベースラインから上の高さ）を取得
let dsR;   //ディセント（ベースライン以下の高さ）を取得
let mojiHR;          //高さはアセントにディセントを足した値

let mojiRX;

let clickV = 0;



const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  w = width / 2;
  h = w;
  startX = width / 2 - w / 2;
  startY = height / 2 - h / 2;
  marginTX = startX - startX / 4 * 3;
  marginTY = startY;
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
  noStroke();
  colorMode(HSB);
  background(0, 0, 50);  //背景色を指定して1回だけ塗る。
  yoko = int(map(mouseX, 0, width, 0, 49));
  if (yoko == 0) {
    fill(0);
    rect(startX, startY, w, h);
  }
  tate = yoko;


  for (let i = 0; i < yoko; i++) {
    hakoW[i] = w / yoko;
    hakoX[i] = hakoW[i] * i;

    for (let j = 0; j < tate; j++) {
      hakoH[j] = h / tate;
      hakoY[j] = hakoH[j] * j;

      if (mode == 0) {
        let hakoColorH;
        let hakoColorS = new Array(yoko);
        let hakoColorB = new Array(tate);
        hakoColorH = clickV * 10;
        hakoColorS[i] = 100 / yoko * (i + 1);
        hakoColorB[j] = 100 / tate * (j + 1);
        fill(hakoColorH, hakoColorS[i], hakoColorB[j]);

      }
      if (mode == 1) {
        let hakoColorH = new Array(yoko);
        let hakoColorS;
        let hakoColorB = new Array(tate);
        hakoColorH[i] = 360 / yoko * (i + 1);
        hakoColorS = clickV * 10;
        hakoColorB[j] = 100 / tate * (j + 1);
        fill(hakoColorH[i], hakoColorS, hakoColorB[j]);

      }
      if (mode == 2) {
        let hakoColorH = new Array(yoko);
        let hakoColorS = new Array(tate);
        let hakoColorB;
        hakoColorH[i] = 360 / yoko * (i + 1);
        hakoColorS[j] = 100 / tate * (j + 1);
        hakoColorB = clickV * 10;
        fill(hakoColorH[i], hakoColorS[j], hakoColorB);

      }
      rect(startX + hakoX[i], startY + hakoY[j], hakoW[i], hakoH[j]);
    }
  }

  for (let i = 0; i < mojis.length; i++) {
    textAlign(LEFT, TOP);
    textSize(45);

    st[0] = "Hue";
    st[1] = "Saturation";
    st[2] = "Brightness";
    mojiT[i] = marginTY + i * marginTY * 1.2;
    mojiW[i] = textWidth(st[i]);    //現在のフォント設定で文字列stの幅を取得
    as[i] = textAscent(st[i]);    //アセント（ベースラインから上の高さ）を取得
    ds[i] = textDescent(st[i]);   //ディセント（ベースライン以下の高さ）を取得
    mojiH[i] = as[i] + ds[i];          //高さはアセントにディセントを足した値

    if (mouseX > marginTX && mouseX < marginTX + mojiW[i]
      && mouseY > mojiT[i] && mouseY < mojiT[i] + mojiH[i]) {
      mojiF[i] = 100;
    } else if (mode == i) {
      mojiF[i] = 100;
    } else {
      mojiF[i] = 0;
    }
    fill(0, 0, mojiF[i])
    textFont("Helvetica-Bold");

    text(st[i], marginTX, mojiT[i]);
    let hensuu = clickV * 10;
    if (mode == i) {
      textSize(36);
      textFont("Helvetica-LightOblique");
      text("=" + hensuu, marginTX, mojiT[i] + marginTY / 2);
    }
  }
  textAlign(LEFT, BOTTOM);
  textFont("Helvetica");
  textSize(36);

  rW = textWidth("Reset");
  asR = textAscent("Reset");    //アセント（ベースラインから上の高さ）を取得
  dsR = textDescent("Reset");   //ディセント（ベースライン以下の高さ）を取得
  mojiHR = asR + dsR;          //高さはアセントにディセントを足した値

  mojiRX = startX + w + 40;
  if (mouseX > mojiRX && mouseX < mojiRX + rW
    && mouseY > startY + h - mojiHR && mouseY < startY + h) {
    fill(100);
  } else {
    fill(0);
  }
  text("Reset", mojiRX, startY + h);

}

function handleTap() {
  clickV += 1;
  if (mode == 0) {
    if (clickV > 36) {
      clickV = 0;
    }
  } else if (mode == 1 || mode == 2) {
    if (clickV > 10) {
      clickV = 0;
    }
  }
  for (let i = 0; i < mojis.length; i++) {
    if (mouseX > marginTX && mouseX < marginTX + mojiW[0]
      && mouseY > mojiT[0] && mouseY < mojiT[0] + mojiH[0]) {
      mojiF[0] = 100;
      mode = 0;
      clickV = 0;
    }
    else if (mouseX > marginTX && mouseX < marginTX + mojiW[1]
      && mouseY > mojiT[1] && mouseY < mojiT[1] + mojiH[1]) {
      mojiF[1] = 100;
      mode = 1;
      clickV = 0;
    }
    else if (mouseX > marginTX && mouseX < marginTX + mojiW[2]
      && mouseY > mojiT[2] && mouseY < mojiT[2] + mojiH[2]) {
      mojiF[2] = 100;
      mode = 2;
      clickV = 0;
    } else if (mouseX > mojiRX && mouseX < mojiRX + rW
      && mouseY > startY + h - mojiHR && mouseY < startY + h) {
      clickV = 0;
    }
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

