let csv;
let places = new Array(); //場所データを入れる配列
let buttons = new Array();
let iconButtons = new Array();
let chizu;
let mode = 1;
let mapX = 0;
let mapY = 0;
let mapW = 0;
let mapH = 0;
let scale = 1.0;    //オリジナル画像に対する表示サイズの縮尺
let curPlace = null;   //現在選択されている場所（Place）のインスタンス
let curTaiken = 0;
let categoryNames = new Array();
let monoCategoryNames = new Array();
let iconData = [
  { name: "学校の備品", path: "bihin.svg" },
  { name: "制作物", path: "sakuhin.svg" },
  { name: "画材・材料", path: "gazai.svg" },
  { name: "ゴミ", path: "gomi.svg" },
  { name: "筆跡", path: "hisseki.svg" },
  { name: "制作道具（工具）", path: "kougu.svg" },
  { name: "日常道具", path: "nichiyouhin.svg" },
  { name: "自然物", path: "shizenbutsu.svg" },
  { name: "制作道具（消耗品）", path: "shoumouhin.svg" },
  { name: "看板・サイン", path: "sign.svg" },
  { name: "その他", path: "sonota.svg" },
];
let icons = new Array(0); //アイコン画像の配列
//let svg;
let switch1X;
let switchY;
let switch2X;
let switchW;
let switchH;

let switchidouX;
let switchidouY;
let switchidouW;
let switchidouH;
let shitenX;
let shitenY;
let shitenX2; //「原因の統計」「内容物の統計」ボタンの始点のx座標
let shitenY2;
let bunsekiBts = new Array(2);  //「原因の統計」「内容物の統計」ボタンの配列
let camera; //画像
let genzaichi;  //画像
let genin;  //画像
let naiyoubutsu;  //画像
let graph;  //画像

let shitenTY;


let buttonGazou;

let closeBt; //閉じるボタン

let gazouX;
let gazouY;
let gazouW;
let gazouH;
let scrollX = 0;
let scrollY = 0;

let meido;

let toukei = false;

let geninT = true;
let naiyouT = true;

let totalCategories = new Array(7);
let totalMonoCategories = new Array(11);



//場所データのcsvとマップの画像を入れる
function preload() {
  //ファイルを"csv"形式として読み込む。また1行目をヘッダー行として扱う
  csv = loadTable("data/placeData2.csv", "csv", "header");
  //map画像の読み込み
  chizu = loadImage("data/maumap.jpg");
  //アイコン画像の読み込み
  for (let i = 0; i < iconData.length; i++) {
    let icon = loadImage("./data/svg/" + iconData[i].path);
    icons.push(icon);
  }
  camera = loadImage("data/button_svg/camera.svg");
  genin = loadImage("data/button_svg/genin.svg");
  genzaichi = loadImage("data/button_svg/genzaichi.svg");
  graph = loadImage("data/button_svg/graph.svg");
  naiyoubutsu = loadImage("data/button_svg/naiyoubutsu.svg");

}

//背景はおいて　データの読み込みを行うgetNumとか
function setup() {
  createCanvas(windowWidth, windowHeight);

}

const DESIGN_W = 1920 * 0.7;
const DESIGN_H = 1200 * 0.7;

function setup() {
  createCanvas(DESIGN_W, DESIGN_H);
  fitCanvasToWindow();
  scaleKeisan();
  let num = csv.getRowCount();    //CSVデータが何行あるか
  console.log("データは" + num + "個あります");
  //行数分だけ繰り返し
  for (let i = 0; i < num; i = i + 1) {
    let row = csv.getRow(i);  //i行目のデータを取得
    //    console.log(row);
    let x = row.getNum("場所(x座標)");    //「x座標」列のデータを取得
    let y = row.getNum("場所(y座標)");    //「y座標」列のデータを取得
    let date = row.getString("日時");
    let taiken = row.getString("説明");
    let category = row.getString("カテゴリ");
    let monoCategory = row.getString("対象の種類");
    let kaisetsu = row.getString("解説");

    //    print(date);
    //    print(taiken);
    let isFound = false;
    for (let j = 0; j < categoryNames.length; j++) {
      if (category == categoryNames[j]) {
        isFound = true;
      }
    }
    if (isFound != true) {
      categoryNames.push(category);
    }

    let isFound2 = false;
    for (let j = 0; j < monoCategoryNames.length; j++) {
      if (monoCategory == monoCategoryNames[j]) {
        isFound2 = true;
      }
    }
    if (isFound2 != true) {
      monoCategoryNames.push(monoCategory);
    }


    let place = new Place(); //placeクラスのインスタンス
    place.ox = x;
    place.oy = y;
    place.x = mapX + place.ox * scale;
    place.y = mapY + place.oy * scale;
    place.ix;
    place.iy;

    place.date = date;
    place.category = category;
    place.monoCategory = monoCategory;
    place.taiken = taiken;
    place.imgPath = "data/shashin_comp/" + (i + 1) + "_konseki.jpg";
    place.oImgPath = "data/shashin/" + (i + 1) + "_konseki.jpeg";
    place.kaisetsu = kaisetsu;

    //    place.img =loadImage(place.imgPath);
    for (let j = 0; j < iconData.length; j++) {
      if (monoCategory == iconData[j].name) {
        place.icon = icons[j];
      }
    }
    places.push(place);   //places配列に新しいplaceを追加
  }



  closeBt = new Button();
  closeBt.label = "×";
  closeBt.w = 30;
  closeBt.h = 30;


  for (let i = 0; i < categoryNames.length; i = i + 1) {
    let button = new Button();
    button.x = 0;
    button.y = 0;
    button.w = 0;
    button.h = 0;
    button.label = categoryNames[i];

    buttons.push(button);   //places配列に新しいplaceを追加
  }
  for (let i = 0; i < monoCategoryNames.length; i = i + 1) {
    let iconButton = new IconButton();
    iconButton.x = 0;
    iconButton.y = 0;
    iconButton.w = 0;
    iconButton.h = 0;
    iconButton.label = iconData[i].name;
    iconButton.icon = icons[i];

    iconButtons.push(iconButton);   //places配列に新しいplaceを追加

  }

  function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    centerX = width / 2;
    centerY = height / 2;
  }

  //「原因の統計」「内容物の統計」ボタンの初期化
  for (let i = 0; i < bunsekiBts.length; i++) {
    bunsekiBts[i] = new RokkakuButton();  //初期化
  }
  bunsekiBts[0].image = genin;  //画像を渡す
  bunsekiBts[0].label = "原因の統計";  //ボタンのラベルを渡す
  bunsekiBts[1].image = naiyoubutsu;
  bunsekiBts[1].label = "内容物の統計";
  bunsekiBts[0].isSelected = false;
  bunsekiBts[1].isSelected = false;


  layoutPlaces();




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



//マップの画像入れる
function draw() {
  colorMode(HSB);
  background(0);
  imageMode(CORNER);
  if (mode == 1) {
    image(chizu, mapX, mapY, mapW, mapH);   //画像の描画
    //places配列の数だけ繰り返し
    for (let i = 0; i < places.length; i = i + 1) {
      if (places[i].isHidden != true) {
        noStroke();
        let curMonocategory = places[i].monocategory; //選択されているもののmonocategoryを取得
        fill(10, 80, 60, 50);
        let iconKyori = dist(places[i].x, places[i].y, mouseX, mouseY);
        //マウスオーバーで半径の目標値を変える
        if (iconKyori <= places[i].r) {
          places[i].ir = 50;
          meido = 100;
          strokeWeight(2);
          //  stroke(360,100,100);
        } else if (toukei == true) {
          places[i].ir = 12;

        } else {
          places[i].ir = 20;
          meido = 80;
        }
        if (places[i].category == "忘れ物の痕跡") {
          fill(50, 80, meido, 90);
        }
        if (places[i].category == "制作活動の痕跡") {
          fill(100, 80, meido, 90);
        }
        if (places[i].category == "制作以外の痕跡") {
          fill(200, 80, meido, 90);
        }
        if (places[i].category == "放置された痕跡") {
          fill(150, 80, meido, 90);
        }
        if (places[i].category == "配慮・工夫の跡") {
          fill(250, 80, meido, 90);
        }
        if (places[i].category == "何かを示す痕跡") {
          fill(300, 80, meido, 90);
        }
        if (places[i].category == "管理された痕跡") {
          fill(350, 80, meido, 90);
        }

        places[i].r = places[i].r + (places[i].ir - places[i].r) / 20.0;  //円の半径を目標値に近づける計算は常にする
        circle(places[i].x, places[i].y, places[i].r * 2);   //それぞれの場所のx, y座標を使って円を描画
        //アイコンを描画
        if (places[i].icon != null) {
          imageMode(CENTER);
          let svgX = places[i].x;
          let svgY = places[i].y;

          //マウスオーバーしている／していないでSVGの大きさの目標値を変える
          if (iconKyori <= places[i].r) {
            places[i].iconIW = places[i].icon.width * 1.0;
            places[i].iconIH = places[i].icon.height * 1.0;
          } else if (toukei == true) {
            places[i].iconIW = places[i].icon.width * 0.35;
            places[i].iconIH = places[i].icon.height * 0.35;
          } else {
            places[i].iconIW = places[i].icon.width * 0.5;
            places[i].iconIH = places[i].icon.height * 0.5;
          }
          places[i].iconW = places[i].iconW + (places[i].iconIW - places[i].iconW) / 20.0;  //SVGの大きさを目標値に近づける計算は常にする
          places[i].iconH = places[i].iconH + (places[i].iconIH - places[i].iconH) / 20.0;

          image(places[i].icon, svgX, svgY, places[i].iconW, places[i].iconH);
        }
      }
    }
    if (curPlace != null) {
      //  let curTaikens = curPlace.taikens;  //現在選択されている場所の体験一覧（taikens）を取得
      let x = curPlace.x;
      let y = curPlace.y;
      let sX = x + 30;
      let sY = y + 30;
      //文字
      let ww = 400;
      let hh = 250;
      let scaleW = ww / curPlace.img.width;
      let scaleH = hh / curPlace.img.height;
      let imgScale = min(scaleW, scaleH);
      let imgW = curPlace.img.width * imgScale;
      let imgH = curPlace.img.height * imgScale;
      if (sY + imgH > height - 15) {
        sY = y - imgH;
      }
      imageMode(CORNER);
      image(curPlace.img, sX, sY, imgW, imgH);

      fill(0, 0, 100);
      noStroke();
      textSize(13);
      textAlign(LEFT, CENTER);
      text(curPlace.date + "\n" + curPlace.taiken, sX, sY + imgH + 15);


      //print(curPlace.img);
      //        drawJTextInBox(places[i].taiken, x, y, windowWidth, windowHeight,false);
      //    if(places[i].isHidden != true){

    }
  }
  if (mode == 2) {
    let leftX = 30;
    let topY = 230;
    let x = leftX;
    let y = topY;
    let maxH = 0; //その行で最大の画像高さを保存しておく変数
    let totalH = 0;
    let isAllLoaded = true;
    for (let i = 0; i < places.length; i++) {
      let place = places[i];//１ことる
      if (place.isHidden == false) {
        if (place.img != null && place.img.width < 2) {
          isAllLoaded = false;
        }
      }
    }
    if (isAllLoaded == true) {
      for (let i = 0; i < places.length; i++) {
        let place = places[i];//１ことる
        if (place.isHidden == false) {
          if (place.img != null && place.img.width > 1) {
            //通常の画像サイズの計算
            let w = 150;
            let h = 150;
            let scaleW = w / place.img.width;
            let scaleH = h / place.img.height;
            let imgScale = min(scaleW, scaleH);
            let imgW = place.img.width * imgScale;  //通常の画像幅
            let imgH = place.img.height * imgScale; //通常の画像高さ

            //自分の幅の半分だけxを右にずらす（通常の画像サイズで計算する）
            x += imgW / 2;
            //画面右端まできたら改行する
            if (x >= width - imgW / 2 - 30) {
              x = leftX + imgW / 2;
              y += maxH + 20;
              maxH = 0;
            }
            //placeのx, yを更新する
            place.ix = x;
            place.iy = y + scrollY;

            let iw;
            let ih;
            let iZIndex;
            //マウスオーバーしている時、しない時で画像の大きさとzIndex（重なりの順序）を変化させる
            if (curPlace == null && place.x - place.imgW / 2 < mouseX && mouseX < place.x + place.imgW / 2 && place.y - place.imgH / 2 < mouseY && mouseY < place.y + place.imgH / 2) {
              //大きい場合のサイズ計算
              let bigW = 300;
              let bigH = 300;
              let bigScaleW = bigW / place.img.width;
              let bigScaleH = bigH / place.img.height;
              let bigImgScale = min(bigScaleW, bigScaleH);
              let bigImgW = place.img.width * bigImgScale;  //大きい場合の画像幅
              let bigImgH = place.img.height * bigImgScale; //大きい場合の画像高さ
              iw = bigImgW;
              ih = bigImgH;
              iZIndex = 999;

            } else {
              iw = imgW;
              ih = imgH;
              iZIndex = 0.0;
            }

            place.imgW += (iw - place.imgW) / 20.0;
            place.imgH += (ih - place.imgH) / 20.0;
            place.zIndex += (iZIndex - place.zIndex) / 20.0;
            if (place.x - place.imgW / 2 < leftX) {
              place.x = place.imgW / 2 + leftX;
            }
            place.x += (place.ix - place.x) / 20.0;
            place.y += (place.iy - place.y) / 20.0;

            //自分の幅の半分と、マージンぶんだけxを右にずらす（通常の画像サイズで計算する）
            x = x + imgW / 2 + 10;
            //その行で最大の画像高さを更新する（通常の画像サイズで計算する）
            maxH = max(maxH, imgH);
            totalH = y + maxH / 2 - topY;
          }
        }
      }
      let frameH = height - topY - 110;
      if (totalH > frameH) {
        let scrollMinY = frameH - totalH;
        if (scrollY < scrollMinY) {
          scrollY = scrollMinY;
        }
        if (scrollY > 0) {
          scrollY = 0;
        }
      } else {
        scrollY = 0;
      }

      //placesをzIndexの順でソートしたコピーを取得する。その順番にplacesの画像を描く（zIndexが小さい＝奥のものから先に描く）
      let places_for_draw = getSortedPlacesByZIndex();
      for (let i = 0; i < places_for_draw.length; i++) {
        let place = places_for_draw[i];
        if (place.isHidden == false) {
          if (place.img != null && place.img.width > 1) {
            imageMode(CENTER);
            image(place.img, place.x, place.y, place.imgW, place.imgH);
            if (curPlace == null & place.x - place.imgW / 2 < mouseX && mouseX < place.x + place.imgW / 2 && place.y - place.imgH / 2 < mouseY && mouseY < place.y + place.imgH / 2) {
              noStroke();
              fill(0, 0, 0, 85);
              textSize(13);
              textAlign(LEFT, TOP);
              rect(place.x - place.imgW / 2, place.y + place.imgH / 2 + 10, max(textWidth(place.date), textWidth(place.taiken)), 30);
              fill(0, 0, 100);
              text(place.date + "\n" + place.taiken, place.x - place.imgW / 2, place.y + place.imgH / 2 + 10);
            }
          }
        }
      }
    } else {  //1つでもロードされてなかった場合
      textAlign(CENTER);
      fill(0, 0, 100);
      noStroke();
      textSize(18);
      text("now loading", width / 2, height / 2);
    }
    //選択されたやつを大きく表示する
    if (curPlace != null) {
      fill(0, 0, 0, 10);
      noStroke();
      rect(0, 0, width, height);
      if (curPlace.oImg != null && curPlace.oImg.width > 1) {
        let imgW = 600;
        let imgH = 600;
        let scaleW = imgW / curPlace.oImg.width;
        let scaleH = imgH / curPlace.oImg.height;
        let imgScale = min(scaleW, scaleH);
        let imgIW = curPlace.oImg.width * imgScale;  //大きい場合の画像幅
        let imgIH = curPlace.oImg.height * imgScale; //大きい場合の画像高さ
        curPlace.oImgW += (imgIW - curPlace.oImgW) / 10.0;
        curPlace.oImgH += (imgIH - curPlace.oImgH) / 10.0;

        fill(0, 0, 30, 80);
        noStroke();
        rect(width / 2 - curPlace.oImgW - 60, height / 2 - curPlace.oImgH / 2 - 15,
          curPlace.oImgW * 2 + 40, curPlace.oImgH + 30);

        imageMode(CENTER);
        image(curPlace.oImg, width / 2 - 250, height / 2, curPlace.oImgW, curPlace.oImgH);
        closeBt.x = width / 2 + curPlace.oImgW - 40;
        closeBt.y = height / 2 - curPlace.oImgH / 2;


        textSize(26);
        fill(0, 0, 100);
        noStroke();
        textAlign(CENTER, CENTER);
        text(closeBt.label, closeBt.x, closeBt.y);

        textSize(15);
        textAlign(LEFT, CENTER);
        textLeading(26);
        drawJTextInBox(curPlace.kaisetsu, width / 2 - 250 + curPlace.oImgW / 2 + 20, height / 2 - curPlace.oImgH / 4, 400, curPlace.oImgH);

      }
    }
  }
  //ボタンの描画
  if (mode == 1 || mode == 2) {
    for (let i = 0; i < buttons.length; i = i + 1) {
      let button = buttons[i];
      fill(0, 0, 50);
      if (mode == 1) {
        button.x = 50;
        button.y = 140 + 80 * i;
        button.w = 120;
        button.h = 50;
        textSize(14);

      } else if (mode == 2) {
        button.x = 320 + 140 * i;
        button.y = 40;
        button.w = 110;
        button.h = 50;
        textSize(14);

      }
      if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {
        fill(0, 0, 70);
      }
      if (button.isSelected == true) {
        if (mode == 1) {
          //「統計から見る」ボタン
          let buttonIconW = 80;
          let buttonIconH = 100;
          let buttonIconScaleW = buttonIconW / graph.width;
          let buttonIconScaleH = buttonIconH / graph.height;
          let buttonIconImgScale = min(buttonIconScaleW, buttonIconScaleH);
          buttonIconW = graph.width * buttonIconImgScale;
          buttonIconH = graph.height * buttonIconImgScale;
          imageMode(CENTER);

          shitenTY = shitenY - 100;
          if (mouseX > shitenX && mouseX < shitenX + 110 && mouseY > shitenTY && mouseY < shitenTY + buttonIconH) {
            fill(0, 0, 100, 100);
          } else {
            fill(0, 0, 70, 100);
          }
          beginShape();
          vertex(shitenX, shitenTY);
          vertex(shitenX + buttonIconW, shitenTY);
          vertex(shitenX + 110, shitenTY + 40);
          vertex(shitenX + buttonIconW, shitenTY + 80);
          vertex(shitenX, shitenTY + 80);
          vertex(shitenX - 30, shitenTY + 40);
          endShape(CLOSE);

          image(graph, shitenX + buttonIconW / 2, shitenTY + buttonIconH / 2, buttonIconW * 0.8, buttonIconH * 0.8);
          fill(0, 0, 0);
          textSize(13);
          textAlign(CENTER, CENTER);
          text("統計から見る", shitenX + buttonIconW / 2, shitenTY + buttonIconH + 5);
        }
        noStroke();
        if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {
          meido = 100;
        } else {
          meido = 80;
        }
        if (button.label == "忘れ物の痕跡") {
          fill(50, 80, meido);
        }
        if (button.label == "制作活動の痕跡") {
          fill(100, 80, meido);
        }
        if (button.label == "制作以外の痕跡") {
          fill(200, 80, meido);
        }
        if (button.label == "放置された痕跡") {
          fill(150, 80, meido);
        }
        if (button.label == "配慮・工夫の跡") {
          fill(250, 80, meido);
        }
        if (button.label == "何かを示す痕跡") {
          fill(300, 80, meido);
        }
        if (button.label == "管理された痕跡") {
          fill(350, 80, meido);
        }

      }


      rect(button.x, button.y, button.w, button.h);
      noStroke();
      fill(0);
      textAlign(CENTER, CENTER);
      textSize(14);
      text(button.label, button.x + button.w / 2, button.y + button.h / 2);
    }

    //フォーマット
    fill(200);

    let fX = 50; //format X
    textSize(24);
    textAlign(LEFT, CENTER);
    text("ムサビ内の人々の痕跡", fX - 20, 40);

    textSize(15);
    text("非意図的・意図的な痕跡", fX - 20, 70);

    textSize(13);
    text("2020年 12月15日　制作：伊林和香", fX - 20, 90);

    textSize(10);
    text("●は痕跡があった場所を示す", fX - 20, height - 30);
    textAlign(RIGHT, CENTER);

    text("データ : 2020年 10月6日・10日、11月6日 製作者調査", width - 20, height - 30);

    //画像から見るボタン、地図から見るボタン
    if (mouseX > switchidouX && mouseX < switchidouX + switchidouW && mouseY > switchidouY && mouseY < switchidouY + switchidouH) {
      fill(0, 0, 100, 100);
    } else {
      fill(0, 0, 70, 100);
    }
    switchidouW = 120;
    switchidouH = 60;
    switchidouX = width - 40 - switchidouW;
    switchidouY = height - 80 - switchidouH;
    //  rect(switchidouX,switchidouY,switchidouW,switchidouH);

    if (mode == 1) {
      buttonGazou = camera;
    } else if (mode == 2) {
      buttonGazou = genzaichi;
    }
    shitenX = switchidouX;
    shitenY = switchidouY;

    let buttonIconW = 80;
    let buttonIconH = 100;
    let buttonIconScaleW = buttonIconW / buttonGazou.width;
    let buttonIconScaleH = buttonIconH / buttonGazou.height;
    let buttonIconImgScale = min(buttonIconScaleW, buttonIconScaleH);
    buttonIconW = buttonGazou.width * buttonIconImgScale;
    buttonIconH = buttonGazou.height * buttonIconImgScale;
    imageMode(CENTER);

    beginShape();
    vertex(shitenX, shitenY);
    vertex(shitenX + buttonIconW, shitenY);
    vertex(shitenX + 110, shitenY + 40);
    vertex(shitenX + buttonIconW, shitenY + 80);
    vertex(shitenX, shitenY + 80);
    vertex(shitenX - 30, shitenY + 40);
    endShape(CLOSE);

    image(buttonGazou, shitenX + buttonIconW / 2, shitenY + buttonIconH / 2, buttonIconW * 0.8, buttonIconH * 0.8);

    fill(0, 0, 0);
    textSize(13);
    textAlign(CENTER, CENTER);
    let moji;
    if (mode == 1) {
      moji = "画像から見る";
    } else {
      moji = "地図から見る";
    }
    text(moji, shitenX + buttonIconW / 2, shitenY + buttonIconH + 5);
  }

  if (mode == 1) {
    for (let i = 0; i < iconButtons.length; i = i + 1) {
      let iconButton = iconButtons[i];
      noStroke();
      if (mouseX > iconButton.x - iconButton.w / 2 && mouseX < iconButton.x + iconButton.w / 2
        && mouseY > iconButton.y - iconButton.h / 2 && mouseY < iconButton.y + iconButton.h / 2) {
        fill(0, 0, 75);
      } else {
        fill(0, 0, 50);
      }
      if (iconButton.isSelected == true) {
        //統計から見るボタン
        let buttonIconW = 80;
        let buttonIconH = 100;
        let buttonIconScaleW = buttonIconW / graph.width;
        let buttonIconScaleH = buttonIconH / graph.height;
        let buttonIconImgScale = min(buttonIconScaleW, buttonIconScaleH);
        buttonIconW = graph.width * buttonIconImgScale;
        buttonIconH = graph.height * buttonIconImgScale;
        imageMode(CENTER);

        shitenTY = shitenY - 100;
        if (mouseX > shitenX && mouseX < shitenX + 110 && mouseY > shitenTY && mouseY < shitenTY + buttonIconH) {
          fill(0, 0, 100, 100);
        } else {
          fill(0, 0, 70, 100);
        }
        beginShape();
        vertex(shitenX, shitenTY);
        vertex(shitenX + buttonIconW, shitenTY);
        vertex(shitenX + 110, shitenTY + 40);
        vertex(shitenX + buttonIconW, shitenTY + 80);
        vertex(shitenX, shitenTY + 80);
        vertex(shitenX - 30, shitenTY + 40);
        endShape(CLOSE);

        image(graph, shitenX + buttonIconW / 2, shitenTY + buttonIconH / 2, buttonIconW * 0.8, buttonIconH * 0.8);
        fill(0, 0, 0);
        textSize(13);
        textAlign(CENTER, CENTER);
        text("統計から見る", shitenX + buttonIconW / 2, shitenTY + buttonIconH + 5);
        //それぞれの内容物ボタン
        if (mouseX > iconButton.x - iconButton.w / 2 && mouseX < iconButton.x + iconButton.w / 2
          && mouseY > iconButton.y - iconButton.h / 2 && mouseY < iconButton.y + iconButton.h / 2) {
          fill(0, 0, 100);
        } else {
          fill(0, 0, 85);
        }
      }
      iconButton.x = 360 + 90 * i;
      iconButton.y = 75;
      iconButton.w = 55;
      iconButton.h = 55;

      ellipse(iconButton.x, iconButton.y, iconButton.w, iconButton.h);
      imageMode(CENTER);
      let iconImgW = iconButton.w * 7 / 10;
      let iconImgH = iconButton.h * 7 / 10;
      let iconScaleW = iconImgW / iconButton.icon.width;
      let iconScaleH = iconImgH / iconButton.icon.height;
      let iconImgScale = min(iconScaleW, iconScaleH);
      iconImgW = iconButton.icon.width * iconImgScale;  //通常の画像幅
      iconImgH = iconButton.icon.height * iconImgScale; //通常の画像高さ

      image(iconButton.icon, iconButton.x, iconButton.y, iconImgW, iconImgH);
      fill(255);
      textSize(11);
      textAlign(CENTER, CENTER);
      text(iconButton.label, iconButton.x, iconButton.y - iconButton.h / 2 - 20)
      //  drawJTextInBox(iconButton.label,iconButton.x-iconButton.w/2-20, iconButton.y-iconButton.h/2-10,70,30);

    }
  }
  //「統計で見る」を押した時
  if (toukei == true) {

    //ボタンの設定
    shitenX2 = 50; //グローバルに宣言してるので「let」いらない
    shitenY2 = 690;     //グローバルに宣言してるので「let」いらない
    for (let i = 0; i < bunsekiBts.length; i++) {
      let bt = bunsekiBts[i];
      bt.x = shitenX2 + 150 * i;
      bt.y = shitenY2;
      bt.w = 140;
      bt.h = 80;
      bt.imgW = 80;
      bt.imgH = 80;
      bt.draw();
    }

    //「統計で見る」をやめる
    closeBt.x = width - 50;
    closeBt.y = 50;
    textSize(40);
    fill(0, 0, 100);
    noStroke();
    textAlign(CENTER, CENTER);
    text(closeBt.label, closeBt.x, closeBt.y);

    let totalWasuremono = 0;
    let totalSeisaku = 0;
    let totalHouchi = 0;
    let totalSeisakuigai = 0;
    let totalHairyo = 0;
    let totalShimesu = 0;
    let totalKanri = 0;
    let totalBihin = 0;
    let totalSeisakubutsu = 0;
    let totalGazai = 0;
    let totalGomi = 0;
    let totalHisseki = 0;
    let totalKougu = 0;
    let totalNichizyou = 0;
    let totalShizenbutsu = 0;
    let totalShoumou = 0;
    let totalSign = 0;
    let totalSonota = 0;

    let graphW;
    let graphH;
    let graphHaba = 20; //棒グラフの棒の短辺

    for (let i = 0; i < totalCategories.length; i++) {
      totalCategories[i] = new TotalCategory();
      totalCategories[i].ix = 0;
      totalCategories[i].iy = 0;
      totalCategories[i].num = 0;
    }
    totalCategories[0].name = "忘れ物の痕跡"
    totalCategories[1].name = "制作活動の痕跡"
    totalCategories[2].name = "放置された痕跡"
    totalCategories[3].name = "制作以外の痕跡"
    totalCategories[4].name = "配慮・工夫の跡"
    totalCategories[5].name = "何かを示す痕跡"
    totalCategories[6].name = "管理された痕跡"

    for (let i = 0; i < totalMonoCategories.length; i++) {
      totalMonoCategories[i] = new TotalMonoCategory();
      totalMonoCategories[i].ix = 0;
      totalMonoCategories[i].iy = 0;
      totalMonoCategories[i].num = 0;
    }
    totalMonoCategories[0].name = "学校の備品"
    totalMonoCategories[1].name = "制作物"
    totalMonoCategories[2].name = "画材・材料"
    totalMonoCategories[3].name = "ゴミ"
    totalMonoCategories[4].name = "筆跡"
    totalMonoCategories[5].name = "制作道具（工具）"
    totalMonoCategories[6].name = "日常道具"
    totalMonoCategories[7].name = "自然物"
    totalMonoCategories[8].name = "制作道具（消耗品）"
    totalMonoCategories[9].name = "看板・サイン"
    totalMonoCategories[10].name = "その他"

    for (let i = 0; i < places.length; i++) {
      if (places[i].isHidden == false) {
        let place = places[i];
        if (geninT == true) {
          for (let j = 0; j < totalCategories.length; j++) {
            if (place.category == totalCategories[j].name) {
              totalCategories[j].num += 1;
              totalCategories[j].iy = 140 + 80 * j + 25;

              for (let k = 0; k < totalCategories[j].num; k++) {
                totalCategories[j].ix = shitenX2 + 120 + 27.5 + 28 * k;
                places[i].ix = totalCategories[j].ix;
                places[i].iy = totalCategories[j].iy;

              }
            }
          }


        } else if (naiyouT == true) {
          for (let j = 0; j < totalMonoCategories.length; j++) {
            if (place.monoCategory == totalMonoCategories[j].name) {
              totalMonoCategories[j].num += 1;
              totalMonoCategories[j].ix = 360 + 90 * j;
              print(totalMonoCategories[j].ix);

              for (let k = 0; k < totalMonoCategories[j].num; k++) {
                totalMonoCategories[j].iy = 75 + 55 + 28 * k;
                places[i].ix = totalMonoCategories[j].ix;
                places[i].iy = totalMonoCategories[j].iy;
              }
            }
            let frameH = height - 75 - 55;
            let maxH = 75 + max(totalMonoCategories[j].num) * 28;
            if (maxH > frameH) {
              let scrollMinY = frameH - maxH;
              if (scrollY < scrollMinY) {
                scrollY = scrollMinY;
              }
              if (scrollY > 0) {
                scrollY = 0;
              }
            } else {
              scrollY = 0;
            }
          }
        }
        places[i].x += (places[i].ix - places[i].x) / 20.0;
        places[i].y += (places[i].iy - places[i].y) / 20.0;

        places[i].y += scrollY;
      }
    }
  } else {
    for (let i = 0; i < places.length; i++) {
      places[i].ix = mapX + places[i].ox * scale;
      places[i].iy = mapY + places[i].oy * scale;

      places[i].x += (places[i].ix - places[i].x) / 20.0;
      places[i].y += (places[i].iy - places[i].y) / 20.0;

    }
  }
}


function getSortedPlacesByZIndex() {
  let copyPlaces = places.slice();
  copyPlaces.sort(function (a, b) {
    if (a.zIndex == b.zIndex) {
      return 0;
    } else if (a.zIndex > b.zIndex) {
      return 1;
    } else {
      return -1;
    }
  });
  return copyPlaces;
}


function mousePressed() {
  if (mode == 1) {
    for (let i = 0; i < places.length; i++) {
      if (places[i].isHidden == false) { //隠されてなかったら
        let kyori = dist(mouseX, mouseY, places[i].x, places[i].y);
        if (kyori < places[i].r) {
          if (curPlace != places[i]) { //今選んでるplaceが新しく選択しようとしているplaceじゃなかったら
            //今までのcurPlaceの画像を消す
            if (curPlace && curPlace.img != null) {
              curPlace.img = null;
            }
            //curPlaceを変更
            curPlace = places[i];   //選択されている場所のインスタンスに、今クリックされた場所を代入する
            //新しいcurPlaceの画像を読み込む
            if (curPlace && curPlace.img == null) {
              curPlace.img = loadImage(curPlace.imgPath);
            }
            for (let j = 0; j < curPlace.taikens.length; j++) {
              let taiken = curPlace.taikens[j];
            }
          }
        }
      }
    }
    for (let i = 0; i < buttons.length; i++) {
      let button = buttons[i];
      button.isPressed = false;
      if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {
        button.isPressed = true;
      }
    }
    for (let i = 0; i < iconButtons.length; i++) {
      let iconButton = iconButtons[i];
      iconButton.isPressed = false;
      let kyori = dist(mouseX, mouseY, iconButton.x, iconButton.y);
      if (iconButton.w / 2 > kyori) {
        //    print(kyori);
        iconButton.isPressed = true;
      }
    }
    if (mouseX > switchidouX && mouseX < switchidouX + switchidouW && mouseY > switchidouY && mouseY < switchidouY + switchidouH) {
      mode = 2;
    }

    if (mouseX > shitenX && mouseX < shitenX + 110 && mouseY > shitenTY && mouseY < shitenTY + 80) {
      toukei = true;
    }
    if (closeBt.x - closeBt.w / 2 <= mouseX && mouseX <= closeBt.x + closeBt.w / 2 &&
      closeBt.y - closeBt.h / 2 <= mouseY && mouseY <= closeBt.y + closeBt.h / 2) {
      toukei = false;
    }
    //「原因の統計」「内容物の統計」ボタン
    for (let i = 0; i < bunsekiBts.length; i++) {
      let bt = bunsekiBts[i];
      if (mouseX > bt.x && mouseX < bt.x + bt.w && mouseY > bt.y && mouseY < bt.y + bt.h) {
        if (i == 0) {   //「原因の統計」ボタン
          if (geninT == true) {
            geninT = false;
            bt.isSelected = false;
          } else {
            geninT = true;
            bt.isSelected = true;
          }
        } else if (i == 1) {   //「内容物の統計」ボタン
          if (naiyouT == true) {
            naiyouT = false;
            bt.isSelected = false;
          } else {
            naiyouT = true;
            bt.isSelected = true;
          }
        }
      }
    }
  } else if (mode == 2) {
    if (mouseX > switchidouX && mouseX < switchidouX + switchidouW && mouseY > switchidouY && mouseY < switchidouY + switchidouH) {
      mode = 1;
      for (let i = 0; i < places.length; i++) {
        let place = places[i];
        place.x = mapX + place.ox * scale;
        place.y = mapY + place.oy * scale;
        if (curPlace) {
          curPlace.img = null;
        }
        curPlace = null;
      }
    }
    for (let i = 0; i < buttons.length; i++) {
      let button = buttons[i];
      button.isPressed = false;
      if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {
        button.isPressed = true;
      }
    }
    if (curPlace == null) {
      for (let i = 0; i < places.length; i++) {
        let place = places[i];
        if (place.isHidden == false) {
          if (place.x - place.imgW / 2 <= mouseX && mouseX <= place.x + place.imgW / 2 &&
            place.y - place.imgH / 2 <= mouseY && mouseY <= place.y + place.imgH / 2) {
            print("clicked");
            //入っている場合前のやつは消して
            if (curPlace != null) {
              curPlace.oImg = null;
            }
            //新しいやつを読み込む
            curPlace = place;
            curPlace.oImg = loadImage(curPlace.oImgPath);
            break;
          }
        }
      }
    } else {
      //閉じるボタンが押されたら
      if (closeBt.x - closeBt.w / 2 <= mouseX && mouseX <= closeBt.x + closeBt.w / 2 &&
        closeBt.y - closeBt.h / 2 <= mouseY && mouseY <= closeBt.y + closeBt.h / 2) {
        if (curPlace != null) {
          curPlace.oImg = null;
          curPlace = null;
        }
      }
    }
  }
}


function mouseReleased() {
  for (let i = 0; i < buttons.length; i++) {
    let button = buttons[i];
    if (button.isPressed == true) {
      if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {
        if (button.isSelected == true) {
          button.isSelected = false;
        } else {
          button.isSelected = true;
        }
        buttonSelectionChanged();
      }
    }
  }
  for (let i = 0; i < iconButtons.length; i++) {
    let iconButton = iconButtons[i];
    let kyori = dist(mouseX, mouseY, iconButton.x, iconButton.y);
    if (iconButton.isPressed == true) {
      if (kyori < iconButton.x / 2) {
        if (iconButton.isSelected == true) {
          iconButton.isSelected = false;
        } else {
          iconButton.isSelected = true;
        }
        buttonSelectionChanged();
      }
    }
  }


}
function mouseWheel(event) {
  if (mode == 1 && toukei == true) {
    scrollY += event.delta; //スクロール量を追加する
  }

  if (mode == 2) {
    scrollY += event.delta; //スクロール量を追加する
  }
}


//--------------------------------------------------
//スマホのタッチ操作対応
//--------------------------------------------------
let touchPrevY = 0;      //直前のタッチY座標（スクロール量の算出に使う）
let isTouchDragging = false; //ドラッグ（スクロール）中かどうか

function touchStarted() {
  //タップ位置はp5.jsが自動的にmouseX/mouseYへ反映済みなので、
  //既存のクリック処理（mousePressed）をそのまま呼び出す
  if (touches.length > 0) {
    touchPrevY = touches[0].y;
    isTouchDragging = true;
  }
  mousePressed();
  return false; //ブラウザ標準のスクロール・ズームを止める
}

function touchMoved() {
  if (isTouchDragging && touches.length > 0) {
    let currentY = touches[0].y;
    let delta = touchPrevY - currentY; //mouseWheelのevent.deltaと同じ符号に合わせる
    if (mode == 1 && toukei == true) {
      scrollY += delta;
    } else if (mode == 2) {
      scrollY += delta;
    }
    touchPrevY = currentY;
  }
  return false; //ブラウザ標準のスクロール・ズームを止める
}

function touchEnded() {
  isTouchDragging = false;
  mouseReleased();
  return false; //ブラウザ標準のスクロール・ズームを止める
}


function buttonSelectionChanged() {

  if (curPlace && curPlace.img != null) {
    curPlace.img = null;
  } //メモリを開放する
  curPlace = null;
  for (let i = 0; i < places.length; i++) {
    let place = places[i];
    place.isHidden = true;  //まず隠す
    let isMatched = true;
    let isSomeBtSelected = false;
    if (isMatched) {
      let isBtMatched = false;
      for (let j = 0; j < buttons.length; j++) {
        let button = buttons[j];
        //ボタンが選択状態で、かつボタンのラベルとplaceのカテゴリー名が等しければ、placeを表示する
        if (button.isSelected == true) {
          isSomeBtSelected = true;
        }
        if (button.isSelected == true && button.label == place.category) {
          isBtMatched = true;
        }
      }
      if (isSomeBtSelected && !isBtMatched) {
        isMatched = false;
      }
    }
    let isSomeIconBtSelected = false;
    if (isMatched) {
      let isIconMatched = false;
      for (let j = 0; j < iconButtons.length; j++) {
        let iconButton = iconButtons[j];
        if (iconButton.isSelected == true) {
          isSomeIconBtSelected = true;
        }
        if (iconButton.isSelected == true && iconButton.label == place.monoCategory) {
          isIconMatched = true;
        }
      }
      if (isSomeIconBtSelected && !isIconMatched) {
        isMatched = false;
      }
    }
    if (isSomeBtSelected || isSomeIconBtSelected) {
      if (isMatched) {
        place.isHidden = false;
      }
    }

    if (mode == 2) {
      if (isMatched == true) {
        if (place.img == null) {
          place.img = loadImage(place.imgPath);
        }
      } else {
        place.img = null;
      }
    }
  }
}

//--------------------------------------------------
//placeを配置し直す
//--------------------------------------------------
function layoutPlaces() {
  for (let i = 0; i < places.length; i++) {
    places[i].x = mapX + places[i].ox * scale;
    places[i].y = mapY + places[i].oy * scale;
  }
}
//--------------------------------------------------
//縮尺を計算する自作関数
//--------------------------------------------------
function scaleKeisan() {
  let scaleW = width / chizu.width;         //画面幅に対するオリジナル画像の幅の比
  let scaleH = height / chizu.height;       //画面の高さに対するオリジナル画像の高さの比
  scale = min(scaleW, scaleH);      //scaleWとscaleHのうち小さい方を縮尺とする（より画面からはみ出してる方の比を採用する）
  mapW = chizu.width * scale;      //オリジナル画像の幅に縮尺を適用し、表示用の幅を決める
  mapH = chizu.height * scale;     //オリジナル画像の高さに縮尺を適用し、表示用の高さを決める
  mapX = width / 2 - mapW / 2;        //画像を画面の中心に持ってくるための計算
  mapY = height / 2 - mapH / 2;        //画像を画面の中心に持ってくるための計算
}
//--------------------------------------------------
//ウィンドウのサイズが変わった時に呼ばれる関数（p5.jsで用意されてる関数）
//--------------------------------------------------
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);    //キャンバスのリサイズ
  scaleKeisan();    //自作のscaleKeisan()関数を呼ぶ
  layoutPlaces();
}
function drawJTextInBox(st, x, y, w, h, ragged = false) {
  if (w > 0) {
    let n = 0;
    let lines = new Array();
    let lineW = 0;
    while (n < st.length) {
      if (n == 0) {
        lines.push({ "chars": [], "width": 0.0 });
      }
      let curLine = lines[lines.length - 1];
      let char = st.charAt(n);
      let charW = textWidth(char);
      if (lineW + charW < w) {
        lineW += charW;
        curLine["chars"].push(char);
        curLine["width"] = lineW;
      } else {
        lineW = charW;
        lines.push({ "chars": [], "width": lineW });
        lines[lines.length - 1]["chars"].push(char);
      }
      n++;
    }
    y += textAscent() + textDescent();
    for (let i = 0; i < lines.length; i++) {
      let curX = x;
      const chars = lines[i]["chars"];
      let spacing = (w - lines[i]["width"]) / (chars.length - 1);
      if (i == lines.length - 1 || ragged == true) {
        spacing = 0.0;
      }
      for (let j = 0; j < chars.length; j++) {
        const char = chars[j];
        text(char, curX, y);
        curX += textWidth(char) + spacing;
      }
      y += textLeading();
    }
  }
}
