let fieldSets = new Array(0);
let sentences = new Array(0);
let cnv;
let saveBt;
let fileSelect;
let fieldContainerName = "fieldContainer";
let fileContainerName = "fileContainer";
let sentenceDataDirectory = "./data/sentence/";
let saveNameField;
let tWeightSlider;
let tSizeSlider;
let expBt;
let shrBt;
let sf = 1; //scale factor
let offX = 0;   //offset x
let offY = 0;   //offset y
let tSizeVal;
let tWeightVal;
let sliderX;
let sliderY;
let isSpacePressed = false;

let drawBt;
let drawMode = false;
let drawPts = new Array();

let hull;
let mouseIsDragging = false;

let cts = new Array(0);   //頂点だけの配列
let pts = new Array(0);   //角を丸くするために頂点の周囲に円形に並べた点の配列        let hull;   //凸包

let pWeightSliderValue = 0;
let cWeightSliderValue = 0;
let pSizeSliderValue = 0;
let cSizeSliderValue = 0;

let realMouseX = 0;
let realMouseY = 0;
let realPMouseX = 0;
let realPMouseY = 0;

const DESIGN_W = 1920;
const DESIGN_H = 1080;

let isDraggingAnything = false;

function setup() {
  cnv = createCanvas(DESIGN_W * 0.75, DESIGN_H); // #mainCanvasContainerの75%相当のサイズ
  cnv.parent("mainCanvasContainer");
  background(0, 0, 0);

  cnv.elt.addEventListener('mousemove', updateRealMouse);
  cnv.elt.addEventListener('mousedown', updateRealMouse);

  cnv.elt.addEventListener('touchstart', updateRealMouseTouch, { passive: false });
  cnv.elt.addEventListener('touchmove', updateRealMouseTouch, { passive: false });

  let sentence = new Sentence();
  sentences.push(sentence);
  let set = new FieldSet(sentence);
  fieldSets.push(set);
  set.setPosition(30, 50);
  expBt = createButton("+");
  expBt.parent("mainCanvasContainer");
  expBt.position(30, 30);
  expBt.mousePressed(expBtClicked);
  expBt.class("scale");
  expBt.elt.addEventListener('touchstart', function (e) {
    e.stopPropagation();
    expBtClicked();
  }, { passive: true });
  expBt.attribute("type", "button");
  shrBt = createButton("−");
  shrBt.parent("mainCanvasContainer");
  shrBt.position(30, 65);
  shrBt.mousePressed(shrBtClicked);
  shrBt.class("scale");
  shrBt.elt.addEventListener('touchstart', function (e) {
    e.stopPropagation();
    shrBtClicked();
  }, { passive: true });
  shrBt.attribute("type", "button");
  // saveNameField = createInput();
  // saveNameField.parent(fileContainerName);
  // saveNameField.position(30, 110); //このposition()内のheightって何？
  // saveBt = createButton("保存する");
  // saveBt.parent(fileContainerName);
  // saveBt.position(200, 110);
  // saveBt.mousePressed(saveBtClicked);
  // saveBt.elt.addEventListener('touchstart', function (e) {
  //   e.stopPropagation();
  //   saveBtClicked();
  // }, { passive: true });
  // saveBt.attribute("type", "button");
  // fileSelect = createSelect();
  // fileSelect.parent(fileContainerName);
  // fileSelect.position(30, 80);
  //listFiles();
  drawBt = createButton("DRAW");
  drawBt.parent(fileContainerName);
  drawBt.position(120, 30);
  drawBt.mousePressed(drawBtClicked);
  drawBt.class("kaku");
  drawBt.id("drawBt");
  drawBt.elt.addEventListener('touchstart', function (e) {
    e.stopPropagation(); // p5.jsのグローバルtouchStartedに処理が渡らないようにする
    drawBtClicked();
  }, { passive: true });
  drawBt.attribute("type", "button");
  writeBt = createButton("WRITE");
  writeBt.parent(fileContainerName);
  writeBt.position(30, 30);
  writeBt.mousePressed(writeBtClicked);
  writeBt.class("kaku");
  writeBt.id("writeBt");
  writeBt.elt.addEventListener('touchstart', function (e) {
    e.stopPropagation(); // p5.jsのグローバルtouchStartedに処理が渡らないようにする
    writeBtClicked();
  }, { passive: true });
  writeBt.attribute("type", "button");
  document.getElementById('writeBt').style.backgroundColor = "#d3ede4";

  sliderX = DESIGN_W * 0.75 - 160; // cnv.parent().offsetWidth の代わりに固定値を使う
  sliderY = DESIGN_H - 95;
  tWeightSlider = createSlider(0, 7, 4, 1);
  tWeightSlider.parent("mainCanvasContainer");
  tWeightSlider.position(sliderX, sliderY);
  tWeightSlider.style('width', '120px');
  tWeightSlider.input(tWeightSliderChanged);

  tSizeSlider = createSlider(0.1, 50, 1, 0.1);
  tSizeSlider.parent("mainCanvasContainer");
  tSizeSlider.position(sliderX, sliderY + 45);
  tSizeSlider.style('width', '120px');
  tSizeSlider.input(tSizeSliderChanged);

  let param = getURLParams();
  if (param.loadFile) {
    loadFile(param.loadFile + ".json");
  }
  fitToWindow();
}

function tWeightSliderChanged() {
  print(tWeightSlider.value());
  for (let i = 0; i < sentences.length; i++) {
    sentences[i].textWeightSliderChanged(tWeightSlider.value());
  }
}
function tSizeSliderChanged() {
  print(tSizeSlider.value());
  for (let i = 0; i < sentences.length; i++) {
    sentences[i].textSizeSliderChanged(tSizeSlider.value());
  }
}
function windowResized() {
  fitToWindow();
}

function fitToWindow() {
  const scaleFactor = max(windowWidth / DESIGN_W, windowHeight / DESIGN_H);
  const main = document.getElementById('main');
  main.style.transform = `scale(${scaleFactor})`;
  main.style.transformOrigin = 'center center';
}

// function windowResized() {
//   resizeCanvas(cnv.parent().offsetWidth, cnv.parent().offsetHeight);
//   saveNameField.position(30, 60);
//   saveBt.position(200, 60);
//   fileSelect.position(30, 30);
//   sliderX = cnv.parent().offsetWidth - 160;
//   sliderY = cnv.parent().offsetHeight - 95;
//   tWeightSlider.position(sliderX, sliderY);
//   tSizeSlider.position(sliderX, sliderY + 45);
// }

function draw() {
  background(255);

  if (keyIsDown(32)) {
    cursor("grab");
  } else {
    cursor(ARROW);
  }
  if (drawMode == true) {
    background(255, 228, 228);
    if (mouseIsDragging == true) {
      stroke(0);
      noFill();
      beginShape();     //図形の描画開始
      for (let i = 0; i < drawPts.length; i = i + 1) {
        let drawPoint = drawPts[i];
        vertex(drawPoint.x, drawPoint.y);
      }
      endShape();
    }
    if (hull) {
      noStroke();
      noFill();
      //  fill(255, 0, 0, 100);
      hull.draw();
    }
  }

  push();
  scale(sf);
  translate(offX, offY);
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    sentence.resetMeishiState();
  }
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    sentence.x = width / 2;
    sentence.y = height / 2;
    sentence.update();
  }
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    sentence.draw();
  }
  /*
  tSizeVal = tSizeSlider.value();
  tWeightVal = tWeightSlider.value();
  //  print("テキストサイズは" + tSizeVal);
  //  print("テキストウェイトは" + tWeightVal);
  for(let i = 0; i < sentences.length; i++){
  let sentence = sentences[i];
  sentence.tSizeVal = tSizeVal;
  sentence.tWeightVal = tWeightVal;
}
*/
  pop();
  defaultText(sliderX, sliderY);
  fill(150);
  textSize(12);
  textAlign(LEFT, TOP);
  text("＋：全体の拡大\nー：全体の縮小\n\nWRITEモード\nドラッグ：要素の移動\nspaceキーを押しながらドラッグ：全体の移動\nダブルクリック：要素の選択⇄解除\n　選択中：右下のバーで文字の太さ・大きさを調整\nadd：関係性の定義を増やす\ndelete：関係性を削除する\n\nDRAWモード\n囲む：「同じグループである」\nshiftキーを押しながら繋ぐ：「関係する」", shrBt.x, shrBt.y + shrBt.height * 2 + 10);
}

function defaultText(x, y) {
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);
  textFont("HiraginoSans-W0");
  text("A", x - 15, y + 2.5); //2.5はinputのheight分
  textFont("HiraginoSans-W7");
  text("A", x + 120 + 15, y + 2.5);
  textFont("HiraginoSans-W3");
  textSize(10);
  text("A", x - 15, y + 45 + 2.5);
  textSize(25);
  text("A", x + 120 + 15, y + 45 + 2.5);
}
function addBtPressed(theSet) {
  // theSet が渡された場合はその位置を基準にし、渡されなかった場合は最後尾を基準にする
  let baseSet = theSet || fieldSets[fieldSets.length - 1];
  let sentence = new Sentence();
  sentences.push(sentence);
  let set = new FieldSet(sentence);
  fieldSets.push(set);
  // 基準となった FieldSet の下に追加
  if (baseSet) {
    set.setPosition(30, baseSet.y + baseSet.h + 25);
  } else {
    set.setPosition(30, 50);
  }
}
function minusBtPressed(theSet) {
  let newSentences = new Array(0);
  for (let i = 0; i < sentences.length; i++) {
    if (sentences[i] != theSet.sentence) {
      newSentences.push(sentences[i]);
    }
  }
  sentences = newSentences;
  if (sentences.length == 0) {
    let sentence = new Sentence();
    sentences.push(sentence);
  }
  makeFieldSets();
}
function expBtClicked() {
  sf *= 1.05;
}
function shrBtClicked() {
  sf *= 0.95;
}
function doubleClicked() {
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    let eventOkita = sentence.onDoubleClicked();
    if (eventOkita == true) {
      break; //trueのやつを見つけたらsentenceの配列の中にもう他に同時にダブルクリックされているやつがないので、もうそれ以上調べなくていい
    }
  }
}

function makeFileSelect(names) {
  fileSelect.html('');
  for (let i = 0; i < names.length; i++) {
    if (names[i] != ".DS_Store") {
      fileSelect.option(names[i]);
    }
  }
  fileSelect.changed(fileSelectChanged);
}
function fileSelectChanged(e) {
  print(e.target.value);
  loadFile(e.target.value);
}
function loadFile(fileName) {
  loadJSON(sentenceDataDirectory + fileName, onJSONFileLoaded);
}
function onJSONFileLoaded(jsonData) {
  let meishis = new Array(0);
  for (let i = 0; i < jsonData.meishis.length; i++) {
    let mData = jsonData.meishis[i];
    let meishi = new Meishi();
    meishi.name = mData.name;
    meishi.x = float(mData.x);
    meishi.y = float(mData.y);
    meishi.r = float(mData.r);
    if (mData.tSize) {
      meishi.tSize = float(mData.tSize);
    }
    if (mData.tFont) {
      meishi.tFont = mData.tFont;
    }
    meishi.hasCircle = boolean(mData.hasCircle);
    meishis.push(meishi);
  }
  sentences = new Array(0);
  for (let i = 0; i < jsonData.sentences.length; i++) {
    let sData = jsonData.sentences[i];
    let sentence = new Sentence();
    sentence.kankei = sData.kankei;
    sentence.jutsugo = sData.jutsugo;
    sentence.x = float(sData.x);
    sentence.y = float(sData.y);
    let mData = sData.meishis;
    print(mData);
    for (let j = 0; j < mData.length; j++) {
      let mName = mData[j];
      for (let k = 0; k < meishis.length; k++) {
        if (mName == meishis[k].name) {
          sentence.meishis.push(meishis[k]);
        }
      }
    }
    sentences.push(sentence);
  }
  print("jsonData:" + jsonData);
  print(sentences);
  makeFieldSets();
}
function makeFieldSets() {
  let selector = '.fieldSet';
  print("selector: " + selector);
  let fs = selectAll(selector);
  print("remove fs");
  //  print(fs);
  for (let i = 0; i < fs.length; i++) {
    fs[i].remove(); //デフォルトのを消してる？
  }
  fieldSets = new Array(0);
  let curY = 50;
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    let set = new FieldSet(sentence);
    fieldSets.push(set);
    set.setPosition(30, curY);
    set.measureHeight();
    curY += set.h + 20;
  }
  //  print(fieldSets);
}
function listFiles() {
  let xmlhttp = new XMLHttpRequest();
  xmlhttp.onreadystatechange = function () {
    if (xmlhttp.readyState == XMLHttpRequest.DONE) {
      if (200 <= xmlhttp.status && xmlhttp.status < 300) {
        console.log(xmlhttp.responseText);
        let fList = JSON.parse(xmlhttp.responseText);
        fList = fList.sort();
        makeFileSelect(fList);
      }
      else if (xmlhttp.status == 400) {
        alert('AJAX error 400');
      }
      else {
        alert('AJAX error more than 200');
      }
    }
  };
  get_ajax_headers('lister.php', xmlhttp);
  // var senddata = "action=es_login&_ajax_nonce=" + ajaxnonce_es_login +"&json_string=" + JSON.stringify(jsonData);
  xmlhttp.send("directory=" + sentenceDataDirectory);

}
function saveBtClicked() {
  let output = {
    sentences: [],
    meishis: []
  };
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    let newLine = {
      kankei: sentence.kankei,
      jutsugo: sentence.jutsugo,
      x: sentence.x,
      y: sentence.y,
      meishis: []
    };
    for (let j = 0; j < sentence.meishis.length; j++) {
      let meishi = sentence.meishis[j];
      newLine.meishis.push(meishi.name);
      let isFound = false;
      for (let k = 0; k < output.meishis.length; k++) {
        if (output.meishis[k].name == meishi.name) {
          isFound = true;
        }
      }
      if (isFound != true) {
        let newMeishiLine = {
          name: meishi.name,
          x: meishi.x,
          y: meishi.y,
          r: meishi.r,
          hasCircle: meishi.hasCircle,
          tSize: meishi.tSize,
          tFont: meishi.tFont
        };
        output.meishis.push(newMeishiLine);
      }
    }
    output.sentences.push(newLine);
  }

  let xmlhttp = new XMLHttpRequest();
  xmlhttp.onreadystatechange = function () {
    if (xmlhttp.readyState == XMLHttpRequest.DONE) {
      if (200 <= xmlhttp.status && xmlhttp.status < 300) {
        console.log(xmlhttp.responseText);
        alert("保存しました！");
        listFiles();
      }
      else if (xmlhttp.status == 400) {
        alert('AJAX error 400');
      }
      else {
        alert('AJAX error more than 200');
      }
    }
  };
  get_ajax_headers('saver.php', xmlhttp);
  let fName = "ibachan" + year() + "" + month() + "" + day() + "" + hour() + "" + minute() + "" + second();
  if (trim(saveNameField.value()) != '') {
    fName = trim(saveNameField.value());
  }
  fName = sentenceDataDirectory + fName + ".json";
  // var senddata = "action=es_login&_ajax_nonce=" + ajaxnonce_es_login +"&json_string=" + JSON.stringify(jsonData);
  xmlhttp.send('fileName=' + fName + '&json_string=' + JSON.stringify(output));

  //  saveJSON(output, "hoge.json");
}

function drawBtClicked() {
  if (drawMode == false) {
    drawMode = true;
    for (let i = 0; i < sentences.length; i++) {
      let sentence = sentences[i];
      sentence.onDrawMode();
    }
  } else {
    drawMode = false;
    for (let i = 0; i < sentences.length; i++) {
      let sentence = sentences[i];
      sentence.offDrawMode();
    }
  }
}

function writeBtClicked() {
  if (drawMode == true) {
    drawMode = false;
    //  background()
    for (let i = 0; i < sentences.length; i++) {
      let sentence = sentences[i];
      sentence.offDrawMode();
    }
  }
  print("writeBtClicked");
  print(drawMode);

}

function updateRealMouse(e) {
  const rect = cnv.elt.getBoundingClientRect();
  const scaleX = width / rect.width;
  const scaleY = height / rect.height;

  realPMouseX = realMouseX;
  realPMouseY = realMouseY;
  realMouseX = (e.clientX - rect.left) * scaleX;
  realMouseY = (e.clientY - rect.top) * scaleY;
}

function mousePressed() {
  mouseIsDragging = true;
  for (let i = 0; i < sentences.length; i++) {
    sentences[i].onMousePressed();
  }

  isDraggingAnything = false;
  for (let i = 0; i < sentences.length; i++) {
    for (let j = 0; j < sentences[i].meishis.length; j++) {
      if (sentences[i].meishis[j].isDragging) {
        isDraggingAnything = true;
      }
    }
  }

  if (drawMode == true) {
    let drawPt = new DrawPoint();
    drawPts = new Array();
    drawPt.x = realMouseX;
    drawPt.y = realMouseY;
    drawPts.push(drawPt);
  }
  pWeightSliderValue = tWeightSlider.value();
  pSizeSliderValue = tSizeSlider.value();
}
function mouseDragged() {
  mouseIsDragging = true;
  if (keyIsDown(32)) {
    offX -= (realPMouseX - realMouseX);
    offY -= (realPMouseY - realMouseY);
  }
  if (drawMode == true) {
    hull = null;
    //一回空にする、active判定もfalseにする
    for (let i = 0; i < sentences.length; i++) {
      let sentence = sentences[i];
      for (let j = 0; j < sentence.meishis.length; j++) {
        sentence.meishis[j].isActive = false;
      }
    }
    let d = dist(realPMouseX, realPMouseY, realMouseX, realMouseY);
    let thre = 5;
    if (d > thre) {
      let angle = atan2(realMouseY - realPMouseY, realMouseX - realPMouseX);
      let num = ceil(d / thre);
      for (let i = 1; i < num; i++) {
        let x = realPMouseX + thre * i * cos(angle);
        let y = realPMouseY + thre * i * sin(angle);
        drawPts.push(new DrawPoint(x, y));
      }
    }
    drawPts.push(new DrawPoint(realMouseX, realMouseY));    //現在の点を追加
  }
}

function mouseReleased() {
  mouseIsDragging = false;
  isDraggingAnything = false;
  cWeightSliderValue = tWeightSlider.value();
  cSizeSliderValue = tSizeSlider.value();

  print("offX = " + offX);
  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    sentence.onMouseReleased();
  }
  if (drawMode == true) {
    document.getElementById('drawBt').addEventListener('click',
      function () {
        this.style.backgroundColor = "#ffcbd3";
      }
    );
    document.getElementById('writeBt').style.backgroundColor = "lightgray";

    /*drawBt.style.background= "orange";
    print(drawBt.style);*/

    if (keyIsDown(16)) { //shiftキー(16)を押していたら
      let overlapMeishis = new Array();
      for (let i = 0; i < sentences.length; i++) {
        let sentence = sentences[i];
        for (let j = 0; j < sentence.meishis.length; j++) {
          let meishi = sentence.meishis[j];
          //sfでスケールを修正したmeishiの座標と幅・高さ
          let meishiW = textWidth(meishi) * sf;
          let meishiH = (textAscent(meishi) + textDescent(meishi)) * sf;
          let meishiX = (meishi.x + offX) * sf;
          let meishiY = (meishi.y + offY) * sf;
          for (let k = 0; k < drawPts.length; k++) {
            let drawPoint = drawPts[k];
            if (drawPoint.x > meishiX - meishiW / 2 && drawPoint.x < meishiX + meishiW / 2
              && drawPoint.y > meishiY - meishiH / 2 && drawPoint.y < meishiY + meishiH / 2) {
              if (overlapMeishis.length != 0) {
                let sameMeishi = false;
                for (let l = 0; l < overlapMeishis.length; l++) {
                  if (overlapMeishis[l] == meishi) {
                    sameMeishi = true;
                  }
                }
                if (sameMeishi == false) {
                  overlapMeishis.push(meishi);
                }
              } else {
                overlapMeishis.push(meishi);
              }
            }
          }
        }
      }
      print(overlapMeishis);
      let overlapSentence = new Sentence();
      for (let i = 0; i < overlapMeishis.length; i++) {
        overlapSentence.setMeishi(i, overlapMeishis[i]);
        overlapSentence.kankei = "に";
        overlapSentence.jutsugo = "関係する";
      }
      print(overlapSentence);
      let isAllMatch = false;
      for (let i = 0; i < sentences.length; i++) {
        let sentence = sentences[i];
        if (sentence.meishis.length == overlapSentence.meishis.length && sentence.jutsugo == "関係する") {
          let isAllIncluded = true;
          for (let j = 0; j < overlapMeishis.length; j++) {
            let isIncluded = false;
            let overlapMeishi = overlapMeishis[j];
            for (let k = 0; k < sentence.meishis.length; k++) {
              if (sentence.meishis[k] == overlapMeishi) {
                isIncluded = true;
              }
            }
            if (isIncluded == false) {
              isAllIncluded = false;
              break;
            }
          }
          if (isAllIncluded == true) {
            isAllMatch = true;
            break;
          }
        }
      }
      if (isAllMatch == false && overlapSentence.meishis.length > 1) {
        sentences.push(overlapSentence);
        makeFieldSets();
      }
    } else if (!keyIsDown(16)) {
      // 凸包の場合（凹みは無視される）
      //  hull = new ConvexHull(drawPts, drawPts.length);
      // 凹包の場合（凹みを考慮するが、綺麗に描かないといけない）
      hull = new ConcaveHull(drawPts, 5);
      if (hull && hull.points) {
        let activeMeishis = new Array();//囲まれてる名詞を取っておく配列
        for (let i = 0; i < sentences.length; i++) {
          let sentence = sentences[i];
          for (let j = 0; j < sentence.meishis.length; j++) {
            let meishi = sentence.meishis[j];
            let meishiX = (meishi.x + offX) * sf;
            let meishiY = (meishi.y + offY) * sf;
            if (hull.pointInPolygonQ(new DrawPoint(meishiX, meishiY), hull.points)) {
              if (activeMeishis.length > 0) {
                let found = false;
                for (let k = 0; k < activeMeishis.length; k++) {
                  if (activeMeishis[k] == meishi) {
                    found = true;
                  }
                }
                if (found == false) {
                  activeMeishis.push(meishi);
                }
                //  print(found);
              } else {
                activeMeishis.push(meishi);
              }
            }
          }
        }
        let hullSentence = new Sentence();
        for (let i = 0; i < activeMeishis.length; i++) {
          hullSentence.setMeishi(i, activeMeishis[i]);
          hullSentence.kankei = "は";
          hullSentence.jutsugo = "同じグループである";
        }
        isAllMatch = false;
        for (let i = 0; i < sentences.length; i++) {
          let sentence = sentences[i];
          if (sentence.meishis.length == hullSentence.meishis.length && sentence.jutsugo == "同じグループである") {
            let isAllIncluded = true;
            for (let j = 0; j < activeMeishis.length; j++) {
              let isIncluded = false;
              let activeMeishi = activeMeishis[j];
              for (let k = 0; k < sentence.meishis.length; k++) {
                if (sentence.meishis[k] == activeMeishi) {
                  isIncluded = true;
                }
              }
              if (isIncluded == false) {
                isAllIncluded = false;
                break;
              }
            }
            if (isAllIncluded == true) {
              isAllMatch = true;
              break;
            }
          }
        }
        if (isAllMatch == false && hullSentence.meishis.length > 1) {
          sentences.push(hullSentence);
          makeFieldSets();
        }
        print("sentences.length:" + sentences.length);
        print(activeMeishis);
        print(sentences);
        print(hullSentence);
        print(isAllMatch);
        //  print(activeMeishis);
        let cts = new Array(0);   //頂点だけの配列
        let pts = new Array(0);   //角を丸くするために頂点の周囲に円形に並べた点の配列        let hull;   //凸包
        for (let i = 0; i < hullSentence.meishis.length; i++) {
          let hullMeishi = hullSentence.meishis[i];
          let pt = new Point(hullMeishi.x, hullMeishi.y);   //新しい点
          cts.push(pt);     //頂点だけの配列に新しい点を追加
          //角丸にするための点群を作る（新しい点の周りに円形に点を並べる
          let num = 12;   //角丸の滑らかさ
          let r = 75;  //角丸具合
          for (let i = 0; i < num; i++) {
            let angle = TWO_PI / num * i;
            let x = hullMeishi.x + r * cos(angle);
            let y = hullMeishi.y + r * sin(angle);
            pts.push(new Point(x, y));
          }
        }
        //全ての点を含む凸包を作る　
        hullSentence.hull = new ConvexHull(pts, pts.length);
      }
    }

  } else if (drawMode == false) {
    document.getElementById('drawBt').addEventListener('click',
      function () {
        this.style.backgroundColor = "lightgray";
      }
    );
    document.getElementById('drawBt').style.backgroundColor = "lightgray";
    document.getElementById('writeBt').addEventListener('click',
      function () {
        this.style.backgroundColor = "#d3ede4";
      }
    );
  }
}
let touchStartX = 0;
let touchStartY = 0;
let lastTapTime = 0;
let lastTouchEndTime = 0;

function updateRealMouseTouch(e) {
  if (e && e.touches && e.touches.length > 0) {
    const touch = e.touches[0];
    const rect = cnv.elt.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;
    realPMouseX = realMouseX;
    realPMouseY = realMouseY;
    realMouseX = (touch.clientX - rect.left) * scaleX;
    realMouseY = (touch.clientY - rect.top) * scaleY;
  }
}

function touchStarted(e) {
  // canvas以外(スライダーやボタン)がタッチされた場合は何もしない
  if (touches.length > 0 && !isTouchOnCanvas(e)) {
    return true; // ブラウザの標準動作を許可
  }
  updateRealMouseTouch();
  touchStartX = realMouseX;
  touchStartY = realMouseY;
  mousePressed();
  return isDraggingAnything ? false : true;
}

function touchMoved(e) {
  if (e && !isTouchOnCanvas(e)) {
    return true;
  }
  mouseDragged();
  return isDraggingAnything ? false : true;
}

function touchEnded(e) {
  if (e && !isTouchOnCanvas(e)) {
    return true;
  }
  mouseReleased();
  const d = dist(touchStartX, touchStartY, realMouseX, realMouseY);
  if (d < 20) {
    const now = millis();
    if (now - lastTouchEndTime < 300) {
      doubleClicked();
      lastTouchEndTime = 0;
    } else {
      handleTap();
      lastTouchEndTime = now;
    }
  }
  return false;
}

function isTouchOnCanvas(e) {
  console.log("touch target tagName:", e.target.tagName, e.target);
  if (e.target && e.target.tagName === "CANVAS") {
    return true;
  }
  return false;
}

function mouseClicked() {
  handleTap();
}

function handleTap() {
  const now = millis();
  if (now - lastTapTime < 300) return;
  lastTapTime = now;

  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i];
    for (let j = 0; j < sentence.meishis.length; j++) {
      let meishi = sentence.meishis[j];
      if (meishi.isSelected == true && pWeightSliderValue == cWeightSliderValue && pSizeSliderValue == cSizeSliderValue) {
        meishi.isSelected = false;
      }
    }
  }
}

function get_ajax_headers(phpFileName, xmlhttp, async) {
  if (async == null) async = true;
  xmlhttp.open("POST", phpFileName, async);
  xmlhttp.setRequestHeader("X-Requested-With", "XMLHttpRequest");
  xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded ; charset=UTF-8");
  xmlhttp.setRequestHeader("X-Content-Type-Options", "nosniff");
  return xmlhttp;
}
