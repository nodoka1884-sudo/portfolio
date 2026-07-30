let cnv;


function setup() {
  let size = min(windowWidth, windowHeight) * 0.8;
  cnv = createCanvas(size, size);  //ウィンドウサイズの指定
  colorMode(HSB);
  background(0, 0, 0);  //背景色を指定して1回だけ塗る。
  noLoop();
}

function windowResized() {
  let size = min(windowWidth, windowHeight) * 0.8;
  resizeCanvas(size, size);
}

function draw() {
  tile();
}
function touchEnded() {
  redraw();
  return false;
}

function mouseClicked() {
  redraw(); // マウスが動くたびに draw() を1回だけ再実行する
}
function tile() {
  noFill();
  stroke(0);
  strokeWeight(1);

  let count = 10;
  let w = width / count;

  for (let i = 0; i < count; i++) {
    for (let j = 0; j < count; j++) {
      //    stroke(0,0,100);
      let value = (i % count) * (j % count)
      let m = map(value, 0, 360, 50, 250);
      fill(m, 0, 0);
      randomShape(i * w, j * w, w);
      //    translate(x,y);
      noFill();
      //  strokeWeight(0.5);
      //  stroke(40,25,35);

      //    square(i*w,j*w,w);

      //      point(i*w+w/2,j*w+w/2,5);
    }
  }
}



function randomShape(x, y, s) {
  let hs = s / 2;

  push();
  translate(x + hs, y + hs);
  if (random(1) > 0.9) {

    let sW = s / 12;
    for (let k = 0; k < 6; k++) {
      let iro = 70 * k;
      let shikaku = map(iro, 0, 360, 350, 360);
      if (random(1) > 0.95) {
        fill(0, 25, 40);
      } else if (random(1) > 0.92) {
        fill(0, 25, 20);
      } else {
        fill(0, 10, 0);
      }
      stroke(shikaku, 50 - 4 * k, 18 * k);
      strokeWeight(1 - k * 0.04);
      square(-hs + sW * k, -hs + sW * k, s - sW * 2 * k);

    }
  }
  else if (random(1) > 0.7) {
    //  stroke(60,50,70);

    rotate(PI / 2 * int(random(4)));
    for (let k = 0; k < 3; k++) {
      if (random(1) > 0.85) {
        fill(350, 30, 70);
      } else if (random(1) > 0.75) {
        fill(350, 40, 30);

      } else {
        fill(0, 0, 0);
      }

      //  stroke(200-k*10,30,30);
      stroke(40, 20, 40);

      strokeWeight(1.8 - k * 0.5);
      //  arc(-hs,-hs,s*2-hs*k,s*2-hs*k,0,HALF_PI);
      triangle(-hs + hs / 3 * k, -hs + hs / 3 * k, -hs + hs / 3 * k, hs - hs / 3 * k, hs - hs / 3 * k, hs - hs / 3 * k);
    }
    fill(0);
    noStroke();
    //stroke(0);
    triangle(hs, hs, hs, -hs, -hs, -hs);

  }
  else if (random(1) > 0.25) {

    rotate(PI / 2 * int(random(4)));
    stroke(0);
    strokeWeight(random(1.0, 6.0));
    for (let k = 0; k < 4; k++) {

      if (random(1) > 0.45) {
        fill(180, 20, 70);
      } else if (random(1) > 0.65) {
        fill(160, 30, 40);
      } else {
        fill(0, 0, 0);
      }
      //arc(-hs,-hs,s*2-hs*k,s*2-hs*k,0,HALF_PI);
      triangle(-hs + hs / 4 * k, -hs + hs / 4 * k, -hs + hs / 4 * k, hs - hs / 4 * k, hs - hs / 4 * k, hs - hs / 4 * k);

    }

    //  triangle(-hs,-hs,-hs,hs,hs,hs);
  } else if (random(1) > 0.05) {
    rotate(PI / 2 * int(random(4)));
    for (let k = 0; k < 2; k++) {

      noStroke();
      strokeWeight(k);

      fill(0, 30, random(20, 60));
      triangle(0 + (hs / 2 * k), 0 + hs / 2 * k, 0 + hs / 2 * k, hs - hs / 2 * k, hs - hs / 2 * k, hs - hs / 2 * k);
    }
  } else {
    noFill();

    square(-hs, -hs, s);
  }
  pop();
}
