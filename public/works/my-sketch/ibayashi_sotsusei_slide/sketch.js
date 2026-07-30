let mode = 0;
let lArrow;
let rArrow;
let a = 0;
let ar;
let scr = 1;
let scl = 1;
// 画像用配列 配列あんまり使えなかった、、
let images = [
  "./imgs/page1.jpg",
  "./imgs/page2.jpg",
  "./imgs/page3.jpg",
  "./imgs/page4.jpg",
  "./imgs/page5.jpg",
  "./imgs/page6.jpg",
  "./imgs/page7.jpg",
  "./imgs/page8.jpg",
  "./imgs/page9.jpg",
  "./imgs/page10.jpg",
  "./imgs/page11.jpg"
];
//let imgs = new Array(images.length);

let page1, page2, page3, page4, page5, page6, page7, page8, page9, page10;
let wR;
let hR;

let displayRects = new Array(4);

let cXs = new Array(10);
let cY = 50;
let cR = 5;
let cHs = new Array(10);

let lArrowW;
let lArrowH;
let rArrowW;
let rArrowH;


function preload() {
  lArrow = loadImage("./imgs/lArrow.svg");
  rArrow = loadImage("./imgs/rArrow.svg");
  page1 = loadImage(images[0]);
  page2 = loadImage(images[1]);
  page3 = loadImage(images[2]);
  page4 = loadImage(images[3]);
  page5 = loadImage(images[4]);
  page6 = loadImage(images[5]);
  page7 = loadImage(images[6]);
  page8 = loadImage(images[7]);
  page9 = loadImage(images[8]);
  page10 = loadImage(images[9]);
  page11 = loadImage(images[10]);
}


const DESIGN_W = 1920;
const DESIGN_H = 1080;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  colorMode(HSB, 100);
  wR = width / 1920;
  hR = height / 1080;
  for (let i = 0; i < displayRects.length; i++) {
    displayRects[i] = new DisplayRect();
    displayRects[i].ow = 570;
    displayRects[i].oh = 380;
  }
  displayRects[0].ox = 100;
  displayRects[0].oy = 174;
  displayRects[1].ox = 730;
  displayRects[1].oy = 174;
  displayRects[2].ox = 100;
  displayRects[2].oy = 619;
  displayRects[3].ox = 730;
  displayRects[3].oy = 619;
  displayRects[0].message = "1";
  displayRects[1].message = "2";
  displayRects[2].message = "3";
  displayRects[3].message = "4";
  fitCanvasToWindow();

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
  clear();
  background(0, 0, 100);
  imgDrawing();
  a += (100 - a) / 80.0;
  fill(0, 0, 100, 100 - a);
  rect(0, 0, width, height);
  let ratio = width / 1920;

  if (mode == 10) {
    for (let i = 0; i < displayRects.length; i++) {
      let dr = displayRects[i];
      dr.x = dr.ox * ratio;
      dr.y = dr.oy * ratio;
      dr.w = dr.ow * ratio;
      dr.h = dr.oh * ratio;
      if (dr.isOver() != true) {
        let rA = 70;
        fill(0, 0, 100, rA);
        rect(dr.x, dr.y, dr.w, dr.h);
      }
    }
  }

  arrowDrawing();
  circleDrawing();
}


function imgDrawing() {
  let imgAspect = page1.height / page1.width;
  let imgW = width;
  if (mode == 0) {
    image(page1, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 1) {
    image(page2, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 2) {
    image(page3, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 3) {
    image(page4, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 4) {
    image(page5, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 5) {
    image(page6, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 6) {
    image(page7, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 7) {
    image(page8, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 8) {
    image(page9, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 9) {
    image(page10, 0, 0, imgW, imgW * imgAspect);
  } else if (mode == 10) {
    image(page11, 0, 0, imgW, imgW * imgAspect);
  }
}

function circleDrawing() {
  if (mode > 0) {
    for (let i = 0; i < cXs.length; i++) {
      let cX = cXs[i];
      cX = 80 + 80 * i;
      let cH = cHs[i];
      cH = 100 - 9 * i;
      if (mode == i + 1) {
        cR = 30;
        fill(cH, 80, 80);
      } else {
        fill(0, 0, 90);
        cR = 10;
      }
      circle(cX, cY, cR);
      if (mode == i + 1) {
        fill(0, 0, 100);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(15);
        text(i + 1, cX, cY);
      }
    }
  }

}

function arrowDrawing() {
  al = lArrow.height / lArrow.width;
  ar = rArrow.height / rArrow.width;
  lArrowW = 80 * scl;
  lArrowH = lArrowW * ar;
  rArrowW = 80 * scr;
  rArrowH = rArrowW * ar;
  let margin = 150;
  let pageL = margin;
  let pageR = width - margin;
  if (mode == 0) {
    rArrowSizeChange();
    image(rArrow, pageR - rArrowW / 2, height / 2 - rArrowH / 2, rArrowW, rArrowH);
  } else if (mode == 10) {
    lArrowSizeChange();
    image(lArrow, pageL - lArrowW / 2, height / 2 - lArrowH / 2, lArrowW, lArrowH);
  } else {
    lArrowSizeChange();
    image(lArrow, pageL - lArrowW / 2, height / 2 - lArrowH / 2, lArrowW, lArrowH);
    rArrowSizeChange();
    image(rArrow, pageR - rArrowW / 2, height / 2 - rArrowH / 2, rArrowW, rArrowH);
  }
}

function lArrowSizeChange() {
  if (mouseX >= 150 && mouseX <= 150 + 50
    && mouseY >= height / 2 - lArrow.height / 2 && mouseY <= height / 2 + lArrow.height / 2) {
    scl += (1.8 - scl) / 15.0;
  } else {
    scl += (1 - scl) / 15.0;
  }
}
function rArrowSizeChange() {
  if (mouseX <= width - 150 && mouseX >= width - 150 - 50
    && mouseY >= height / 2 - rArrow.height / 2 && mouseY <= height / 2 + rArrow.height / 2) {
    scr += (1.8 - scr) / 15.0;
  } else {
    scr += (1 - scr) / 15.0;
  }
}

let lastTapTime = 0;

function handleTap() {
  const now = millis();
  if (now - lastTapTime < 300) return; // 300ms以内の連続発火は無視
  lastTapTime = now;

  if (mode > 0) {
    for (let i = 0; i < cXs.length; i++) {
      let cX = cXs[i];
      cX = 80 + 80 * i;
      if (mouseX > cX - cR / 2 && mouseX < cX + cR / 2
        && mouseY > cY - cR / 2 && mouseY < cY + cR / 2) {
        mode = i + 1;
      }
    }
  }
  if (mode >= 0 && mode < 11) {
    clear();
    imgDrawing();
    arrowDrawing();
    if (mode > 0 && mouseX >= 30 && mouseX <= 30 + lArrowW * scl
      && mouseY >= height / 2 - lArrowH / 2 && mouseY <= height / 2 + lArrowH / 2) {
      mode -= 1;
      a = 0;
      a += (100 - a) / 60.0;
      fill(0, 0, 100, 100 - a);
      rect(0, 0, width, height);
    } else if (mouseX <= width - 30 && mouseX >= width - 30 - rArrowW * scr
      && mouseY >= height / 2 - rArrowH / 2 && mouseY <= height / 2 + rArrowH / 2 && mode < 10) {
      mode += 1;
      a = 0;
      a += (100 - a) / 60.0;
      fill(0, 0, 100, 100 - a);
      rect(0, 0, width, height);
    }
    //  print(a);
    if (mode == 10) {
      for (let i = 0; i < displayRects.length; i++) {
        let dr = displayRects[i];
        if (dr.isOver() == true) {
          window.location.href = "../ibayashi_sotsusei_0326/index.html?loadFile=" + dr.message;
          console.log(dr.message);
        }
      }
    }
  }
}

function touchStarted() {
  handleTap();
  return false; // スクロールなどのデフォルト動作を抑制
}

function mouseClicked() {
  handleTap();
}



class DisplayRect {
  constructor() {
    this.x = 0;   //現実の座標
    this.y = 0;
    this.ox = 0;  //理想の画面幅での位置
    this.oy = 0;
    this.w = 100;
    this.h = 100;
    this.ow = 100;
    this.oh = 100;
    this.message = "1.json";
  }
  isOver() {
    if (this.x <= mouseX && mouseX <= this.x + this.w && this.y <= mouseY && mouseY <= this.y + this.h) {
      return true;
    }
    return false;
  }
}
