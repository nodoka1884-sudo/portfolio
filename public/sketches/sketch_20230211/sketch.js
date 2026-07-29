let genbun = "ビスケットをポケットにしまい、それを叩いたなら、痛みだけが残るぞい"
let bunsho = genbun.split("");
let x = new Array(bunsho.length);
let y = new Array(bunsho.length);
let kakudo = new Array(bunsho.length);
let speed = 2;
let bun = new Array(bunsho.length);
// let mincho;

const DESIGN_W = 1920;
const DESIGN_H = 1200;

// function preload() {
//   mincho = loadFont("https://fonts.gstatic.com/s/shipporimincho/v17/VdGGAZweH5EbgHY6YExcZfDoj0BA3v-E7LtI--S-pX07Kz3K0FMbTUatrDYV2AI0.0.woff2");
// }

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  fill(255);
  textSize(30);
  textFont("Shippori Mincho");

  document.querySelector('canvas').addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  for (let i = 0; i < bunsho.length; i++) {

    bun[i] = new Bunsho;
    bun[i].moji = bunsho[i];
    bun[i].x = random(0, int(width));
    bun[i].y = random(0, int(height));
    bun[i].kakudo = random(0, 360);
    bun[i].addX = speed * cos(bun[i].kakudo);
    bun[i].addY = speed * sin(bun[i].kakudo);
    bun[i].space = textWidth(bun[i].moji) / 3;
    bun[i].tX = width / 2 -
      (textWidth(bun[i].moji) * bunsho.length + bun[i].space * (bunsho.length - 1)) / 2
      + (textWidth(bun[i].moji) + bun[i].space) * i;
    bun[i].tY = height / 2;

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
  background(0);
  for (let i = 0; i < bunsho.length; i++) {
    bun[i].draw();

    if (keyIsPressed && keyCode === 32 || touches.length > 0) {
      for (let i = 0; i < bunsho.length; i++) {
        bun[i].update();
      }
    }

    if (bun[i].x < 0 || bun[i].x > width) {
      bun[i].addX = bun[i].addX * -1;
    }
    if (bun[i].y < 0 || bun[i].y > height) {
      bun[i].addY = bun[i].addY * -1;
    }

    stroke(90);
    strokeWeight(1);
    if (i > 0) {
      line(bun[i].x, bun[i].y, bun[i - 1].x, bun[i - 1].y);
      //print(bun.x[i-1]);
    }
    noStroke();
    textAlign(CENTER, CENTER);
    text(bun[i].moji, bun[i].x, bun[i].y);

  }
}


function keyReleased() {
  resetMovement();
}

function touchEnded() {
  resetMovement();
  return false; // ページのスクロールなどを防ぐ
}

function resetMovement() {
  for (let i = 0; i < bunsho.length; i++) {
    bun[i].addX = speed * cos(bun[i].kakudo);
    bun[i].addY = speed * sin(bun[i].kakudo);
  }
}



class Bunsho {
  constructor() {
    this.moji = "";
    this.x = 0;
    this.y = 0;
    this.kakudo = 0;
    this.addX = 0;
    this.addY = 0;

    this.tX = 0;
    this.tY = 0;
    this.space = 0;
  }
  draw() {
    this.x += this.addX;
    this.y += this.addY;
  }

  update() {
    this.addX = (this.tX - this.x) / 50.0;
    this.addY = (this.tY - this.y) / 50.0;
  }
}
