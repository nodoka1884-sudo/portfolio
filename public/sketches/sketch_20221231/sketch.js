let usaNum = 1;
let hoshis = new Array(200);
let hoshisX = new Array(hoshis.length);
let hoshisY = new Array(hoshis.length);
let hoshisH = new Array(hoshis.length);

const DESIGN_W = 1920 * 0.65;
const DESIGN_H = 1200 * 0.65;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  colorMode(RGB, 255);

  noStroke();
  for (let i = 0; i < usaNum; i++) {
    usagis[i] = new Usagi(int(i / 2), i % 2);
    usagis[i].posX = width / 2 + int(i / 2) * (width / 2);
    usagis[i].posY = (height / 2) + i % 2 * height;
    usagis[i].tgtX = usagis[i].posX;
    usagis[i].tgtY = usagis[i].posY;
  }
  noCursor();
  for (let i = 0; i < hoshis.length; i++) {
    hoshisX[i] = random(0, width);
    hoshisY[i] = random(0, height);
    hoshisH[i] = random(10, 120);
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

class Usagi {
  constructor() {
    this.posX = 0;
    this.posY = 0;
    this.movX = 0;
    this.movY = 0;
    this.tgtX = 0;
    this.tgtY = 0;
    this.leftEyeX = 0;
    this.leftEyeY = 0;
    this.rightEyeX = 0;
    this.rightEyeY = 0;
  }
  draw() {
    noStroke();
    //顔
    fill(255, 100, 120);
    ellipse(this.posX, this.posY, 70, 70);

    //耳
    rect(this.posX - 15, this.posY - 60, 15, 40);
    rect(this.posX + 5, this.posY - 60, 15, 40);
    ellipse(this.posX - 7.5, this.posY - 60, 15, 15);
    ellipse(this.posX + 12.5, this.posY - 60, 15, 15);

    fill(255);//白目
    ellipse(this.posX - 6, this.posY - 8, 13, 13);
    ellipse(this.posX + 6, this.posY - 8, 13, 13);


    fill(0);//黒目
    this.leftEyeX = this.posX - 6;
    this.leftEyeY = this.posY - 8;
    this.rightEyeX = this.posX + 6;
    this.rightEyeY = this.posY - 8;
    ellipse(this.leftEyeX, this.leftEyeY, 4, 4);
    ellipse(this.rightEyeX, this.rightEyeY, 4, 4);


    stroke(255);//くち
    strokeWeight(2);
    noFill();
    arc(this.posX + 4, this.posY + 3, 7, 8, 0, PI);

  }
  update() {
    noStroke();
    //顔
    fill(255, 100, 120);
    ellipse(this.posX, this.posY, 70, 70);

    //耳
    rect(this.posX - 15, this.posY - 60, 15, 40);
    rect(this.posX + 5, this.posY - 60, 15, 40);
    ellipse(this.posX - 7.5, this.posY - 60, 15, 15);
    ellipse(this.posX + 12.5, this.posY - 60, 15, 15);

    fill(255);//白目
    ellipse(this.posX - 6, this.posY - 8, 13, 13);
    ellipse(this.posX + 6, this.posY - 8, 13, 13);


    fill(0);//黒目
    this.leftEyeX = this.posX - 6;
    this.leftEyeY = this.posY - 8;
    this.rightEyeX = this.posX + 6;
    this.rightEyeY = this.posY - 8;
    ellipse(this.leftEyeX, this.leftEyeY, 4, 4);
    ellipse(this.rightEyeX, this.rightEyeY, 4, 4);



    fill(255)
    ellipse(this.posX + 4, this.posY + 8, 8, 10);
  }
}


class Hoshi {
  constructor() {
    this.posX = 0;
    this.posY = 0;
    this.hue = 0;
  }
  draw() {
    noStroke();
    colorMode(HSB);
    beginShape();
    vertex(this.posX - 2, this.posY - 1);
    vertex(this.posX - 1, this.posY - 3);
    vertex(this.posX + 1, this.posY - 1.5);
    vertex(this.posX + 2, this.posY - 2);
    vertex(this.posX + 2.5, this.posY + 1);
    vertex(this.posX + 3, this.posY + 2);
    vertex(this.posX, this.posY + 1.5);
    vertex(this.posX - 1, this.posY + 3);
    vertex(this.posX - 1.5, this.posY + 1);
    vertex(this.posX - 3, this.posY - 0.5);
    endShape(CLOSE);
  }
}

let usagis = new Array(usaNum);




function draw() {

  background(255, 250, 247);

  //Hoshi
  for (let i = 0; i < hoshis.length; i++) {
    hoshis[i] = new Hoshi();
    hoshis[i].posX = hoshisX[i];
    hoshis[i].posY = hoshisY[i];
    hoshis[i].hue = hoshisH[i];
    fill(hoshis[i].hue, 80, 100);
    hoshis[i].draw();
  }
  colorMode(RGB, 255);
  noStroke();
  fill(0);

  //テキスト
  textAlign(CENTER, CENTER);
  textFont("PA1GothicStdN-Regular")
  textSize(24);
  let tM = "あけおめです〜！\n2023年もよろしくお願いします！"
  //let tW = textWidth(tM);
  let tX = width / 2;
  let tY = height / 2 - 225;
  text(tM, tX, tY);

  //usa
  for (let i = 0; i < usaNum; i++) {
    usagis[i].draw();
    //  print("mouseX =" + mouseX);
    //  print("usagi =" + usagis[i].posX);
    if (abs(mouseX - usagis[i].posX) < 50 && abs(mouseY - usagis[i].posY) < 50 && usagis[i].movY == 0) {
      usagis[i].movY = -7;
    }
    usagis[i].posY += usagis[i].movY;
    if (usagis[i].posY < usagis[i].tgtY) {
      usagis[i].movY += 0.3;
    }
    if (usagis[i].posY > usagis[i].tgtY) {
      usagis[i].posY = usagis[i].tgtY;
      usagis[i].movY = 0;
    }
    if (usagis[i].movY != 0) {
      usagis[i].update();
      fill(255, 100, 120);
      noStroke();
      textSize(20);
      let tM2 = "＼あけおめ／"
      //  let tW2 = textWidth(tM2);
      let tX2 = width / 2;
      let tY2 = usagis[i].posY - 85;
      text(tM2, tX2, tY2);
      akeomeSumi = true;
    }
  }

  //ninjin
  colorMode(RGB, 255);
  strokeJoin(ROUND);
  strokeWeight(5)
  smooth()

  stroke(3, 113, 24);
  fill(3, 113, 24);
  beginShape();
  vertex(mouseX + 20, mouseY + 20);
  vertex(mouseX + 50, mouseY - 5);
  vertex(mouseX + 40, mouseY - 10);
  vertex(mouseX + 30, mouseY - 25);
  endShape(CLOSE);

  stroke(100, 190, 97);
  fill(100, 190, 97);
  beginShape();
  vertex(mouseX + 10, mouseY - 10);
  vertex(mouseX + 20, mouseY - 30);
  vertex(mouseX + 25, mouseY - 10);
  vertex(mouseX + 30, mouseY - 15);
  vertex(mouseX + 20, mouseY + 15);
  vertex(mouseX + 10, mouseY + 5);
  endShape(CLOSE);

  //mouse carrot
  fill(250, 120, 40);
  stroke(250, 120, 40);
  beginShape();
  vertex(mouseX + 30, mouseY + 20);
  vertex(mouseX, mouseY + 10);
  vertex(mouseX - 20, mouseY + 80);
  endShape(CLOSE);

  fill(255, 178, 126);
  stroke(255, 178, 126);

  ellipse(mouseX, mouseY + 50, 15, 2);
  ellipse(mouseX + 10, mouseY + 30, 20, 8);

}
