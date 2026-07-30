
let count = 5;
let reloadW = 70;
let reloadH = 30;

function setup() {
  let size = min(windowWidth, windowHeight);
  let cnv = createCanvas(size, size);
  cnv.parent(document.body);
  noLoop();

}

function windowResized() {
  let size = min(windowWidth, windowHeight);
  resizeCanvas(size, size);
}

function draw() {
  background(180, 180, 170);  //背景色を指定して1回だけ塗る。
  stroke(200, 170, 170);
  squareRecursion(60, 60, width - 120, count);

}

function touchEnded() {
  redraw();
  return false;
}

function mouseClicked() {
  redraw(); // マウスが動くたびに draw() を1回だけ再実行する
}

function squareRecursion(x, y, size, n) {
  square(x, y, size);
  n--; //n = n-1
  if (n >= 0) {
    let hs = size / 2;
    let p = map(n, 0, count - 1, 0.5, 0); //probability

    if (random(1) > p) {
      strokeWeight(1);

      noFill();
      stroke(200, 170, 170);
      fill(210, 100, 100);
      squareRecursion(x, y, hs, n);
      arc(x, y, hs / 2, hs / 2, 0, HALF_PI);

    }
    if (random(1) > p) {
      noStroke();
      fill(150, 150, 0);
      squareRecursion(x + hs, y + hs, hs, n);
      if (random(0.2) > p) {
        fill(250, 100, 100);
        circle(x + hs + hs / 2, y + hs / 2, 20);
        fill(150, 150, 0);
        circle(x + hs + hs / 2, y + hs / 2, 10);
      }
    }
    if (random(1) > p) {
      fill(170, 80, 120);
      noStroke();
      squareRecursion(x + hs, y, hs, n);
      fill(0, 120, 150);


      circle(x + hs, y + hs, hs);
      stroke(225);

      strokeWeight(2);
      if (random(0.5) > p) {

        fill(150, 150, 0);
        circle(x + hs, y + hs, hs * 2 / 3);
      }
      stroke(200, 170, 170);
      if (random(0.2) > p) {
        strokeWeight(1);
        fill(185, 110, 110);


        circle(x + hs, y + hs, hs / 2);
        fill(220);

        stroke(200, 170, 170);
        circle(x + hs, y + hs, hs / 3);

        noStroke();
      }
    }
    if (random(1) > p) {
      noStroke();


      strokeWeight(1);
      fill(200);

      squareRecursion(x, y + hs, hs, n);
      noStroke();
      fill(0, 120, 150);

      triangle(x, y + hs, x, y + hs * 2, x + hs, y + hs);
      fill(150, 150, 0);
      stroke(200, 170, 170);
      strokeWeight(2);
      triangle(x, y + hs, x, y + hs / 2, x + hs / 2, y + hs);

      if (random(0.3) > p) {
        for (let i = 0; i < 5; i++) {
          let q = map(i, 0, 4, 0, hs / 2);
          fill(220 - q, 100 - q, 100 - q);
          triangle(x + q, y + hs / 2 + q, x + q, y + hs - q, x + hs / 2 - q, y + hs / 2 + q);
        }
      }
    }

  }
}
