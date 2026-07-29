class Sentence {
  constructor() {
    this.meishis = new Array(0);
    this.kankei = "";
    this.jutsugo = "";
    this.x = 0;
    this.y = 0;
    //    this.tSizeVal = 1;
    //    this.tWeightVal = 4;
    this.isDragged = false;
    this.hull = null;
    this.drawMode = false;
  }
  //既存のMeishiをセットする
  setMeishi(childNum, theMeishi) {
    this.meishis[childNum] = theMeishi;
  }
  //新たなMeishiを作って、それをセットする
  addNewMeishi(childNum, newName) {
    while (this.meishis.length < childNum + 1) {  //足りなかったら
      this.meishis.push(new Meishi());
      this.meishis[this.meishis.length - 1].x = random(200, width - 400);
      this.meishis[this.meishis.length - 1].y = random(200, height - 200);
    }
    this.meishis[childNum].name = newName; //newName??→sketchだとfield.meishi.value()にあたる
  }
  //描画関係
  update() {
    //線を描く
    if (this.meishis.length == 2) {
      let meishi0 = this.meishis[0];
      let meishi1 = this.meishis[1];
      let angle1 = PI / 4;
      let tenR = 15; //meishiから起点・終点までの長さ
      let betweenMeishis = atan2(meishi1.y - meishi0.y, meishi1.x - meishi0.x);
      let arrowAngle = PI / 8; //矢印の角度
      let arrowR = tenR / 2; //矢印の長さ

      //1本だけの矢印で文字にかぶらないように始点・終点をずらす
      let point1x = meishi0.x + tenR * cos(betweenMeishis);
      let point1y = meishi0.y + tenR * sin(betweenMeishis);
      let point2x = meishi1.x + tenR * cos(PI + betweenMeishis);
      let point2y = meishi1.y + tenR * sin(PI + betweenMeishis);
      //1本だけの矢印の点
      let arrowPoint1x = point1x + arrowR * cos(betweenMeishis + arrowAngle);
      let arrowPoint1y = point1y + arrowR * sin(betweenMeishis + arrowAngle);
      let arrowPoint2x = point1x + arrowR * cos(betweenMeishis - arrowAngle);
      let arrowPoint2y = point1y + arrowR * sin(betweenMeishis - arrowAngle);

      //「逆である」のときの反対の矢印
      let arrowPoint3x = point2x + arrowR * cos(PI + betweenMeishis + arrowAngle);
      let arrowPoint3y = point2y + arrowR * sin(PI + betweenMeishis + arrowAngle);
      let arrowPoint4x = point2x + arrowR * cos(PI + betweenMeishis - arrowAngle);
      let arrowPoint4y = point2y + arrowR * sin(PI + betweenMeishis - arrowAngle);


      //循環・影響
      //まずmeishiからちょっと離れたところに矢印の起点・終点の座標をとる
      let ten1x = meishi0.x + tenR * cos(betweenMeishis + angle1);
      let ten1y = meishi0.y + tenR * sin(betweenMeishis + angle1);
      let ten2x = meishi0.x + tenR * cos(betweenMeishis - angle1);
      let ten2y = meishi0.y + tenR * sin(betweenMeishis - angle1);
      let ten3x = meishi1.x + tenR * cos(PI + betweenMeishis + angle1);
      let ten3y = meishi1.y + tenR * sin(PI + betweenMeishis + angle1);
      let ten4x = meishi1.x + tenR * cos(PI + betweenMeishis - angle1);
      let ten4y = meishi1.y + tenR * sin(PI + betweenMeishis - angle1);

      //循環・影響の矢印をかく
      let arrowTen1x = ten1x + arrowR * cos(betweenMeishis + arrowAngle);
      let arrowTen1y = ten1y + arrowR * sin(betweenMeishis + arrowAngle);
      let arrowTen2x = ten1x + arrowR * cos(betweenMeishis - arrowAngle);
      let arrowTen2y = ten1y + arrowR * sin(betweenMeishis - arrowAngle);
      let arrowTen3x = ten3x + arrowR * cos(PI + betweenMeishis + arrowAngle);
      let arrowTen3y = ten3y + arrowR * sin(PI + betweenMeishis + arrowAngle);
      let arrowTen4x = ten3x + arrowR * cos(PI + betweenMeishis - arrowAngle);
      let arrowTen4y = ten3y + arrowR * sin(PI + betweenMeishis - arrowAngle);

      if (this.jutsugo == "関係する") {
        noFill();
        stroke(0);
        line(point1x, point1y, point2x, point2y);
      } else if (this.jutsugo == "逆である") {
        noFill();
        stroke(0);
        line(point1x, point1y, point2x, point2y);
        line(point1x, point1y, arrowPoint1x, arrowPoint1y);
        line(point1x, point1y, arrowPoint2x, arrowPoint2y);
        line(point2x, point2y, arrowPoint3x, arrowPoint3y);
        line(point2x, point2y, arrowPoint4x, arrowPoint4y);
      } else if (this.jutsugo == "循環する") {
        noFill();
        stroke(0);
        drawingContext.setLineDash([10, 10]);
        line(ten1x, ten1y, ten4x, ten4y);
        line(ten2x, ten2y, ten3x, ten3y);
        drawingContext.setLineDash([1]);
        line(ten1x, ten1y, arrowTen1x, arrowTen1y);
        line(ten1x, ten1y, arrowTen2x, arrowTen2y);
        line(ten3x, ten3y, arrowTen3x, arrowTen3y);
        line(ten3x, ten3y, arrowTen4x, arrowTen4y);
      } else if (this.jutsugo == "影響し合う") {
        noFill();
        stroke(0);
        line(ten1x, ten1y, ten4x, ten4y);
        line(ten2x, ten2y, ten3x, ten3y);
        line(ten1x, ten1y, arrowTen1x, arrowTen1y);
        line(ten1x, ten1y, arrowTen2x, arrowTen2y);
        line(ten3x, ten3y, arrowTen3x, arrowTen3y);
        line(ten3x, ten3y, arrowTen4x, arrowTen4y);
      } else if (this.jutsugo == "変化する") {
        drawingContext.setLineDash([10, 10]);
        noFill();
        stroke(0);
        line(point1x, point1y, point2x, point2y);
        drawingContext.setLineDash([1]);
        line(point1x, point1y, arrowPoint1x, arrowPoint1y);
        line(point1x, point1y, arrowPoint2x, arrowPoint2y);
      } else if (this.jutsugo == "生じる") {
        noFill();
        stroke(0);
        line(point1x, point1y, point2x, point2y);
        line(point1x, point1y, arrowPoint1x, arrowPoint1y);
        line(point1x, point1y, arrowPoint2x, arrowPoint2y);
      }
      /*
      else if(this.jutsugo == "重要である") {
        for(let i = 0; i < this.meishis.length; i++){
          let meishi = this.meishis[i];
          if(i == 0){
            meishi.tFont = "HiraginoSans-W6";
            print("重要");
          }else{
            meishi.tFont = "HiraginoSans-W3";
          }
        }
      }
      else if(this.jutsugo == "規模が大きい" || this.jutsugo == "規模が小さい") {
        if(this.jutsugo == "規模が大きい" ){
          for(let i = 0; i < this.meishis.length; i++){
            let meishi = this.meishis[i];
            if(i == 0){
              meishi.tSize *= 1.5;
            }else{
              meishi.tSize *= 1;
            }
          }
        }else{
          for(let i = 0; i < this.meishis.length; i++){
            let meishi = this.meishis[i];
            if(i == 0){
              meishi.tSize *= 1;
            }else{
              meishi.tSize *= 1.5;
            }
          }
        }
      }
      */
    }
    //meishisが2以上の時もあるので、上のif文には入れないほうがいい
    //あと、毎回凸包を計算すると重くなる可能性があるので、座標に変化があったときだけにすべき
    if (this.jutsugo == "同じグループである") {
      let cts = new Array(0);   //頂点だけの配列
      let pts = new Array(0);   //角を丸くするために頂点の周囲に円形に並べた点の配列        let hull;   //凸包
      for (let i = 0; i < this.meishis.length; i++) {
        let meishi = this.meishis[i];
        let pt = new Point(meishi.x, meishi.y);   //新しい点
        cts.push(pt);     //頂点だけの配列に新しい点を追加
        //角丸にするための点群を作る（新しい点の周りに円形に点を並べる
        let num = 12;   //角丸の滑らかさ
        let r = 75;  //角丸具合
        for (let i = 0; i < num; i++) {
          let angle = TWO_PI / num * i;
          let x = meishi.x + r * cos(angle);
          let y = meishi.y + r * sin(angle);
          pts.push(new Point(x, y));
        }
      }
      //全ての点を含む凸包を作る　
      this.hull = new ConvexHull(pts, pts.length);
    }
    //ノード
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      if (meishi.isDragging == true) {
        meishi.x += (realMouseX / sf - meishi.x - offX) / 3.0;
        meishi.y += (realMouseY / sf - meishi.y - offY) / 3.0;
      } else {
        if (meishi.isSelected == true) {
          meishi.fill = 255;
        } else {
          meishi.fill = 0;
        }
      }
    }
  }
  textSizeSliderChanged(newSize) {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      if (meishi.isSelected == true) {
        meishi.tSize = newSize;
      }
    }
  }
  textWeightSliderChanged(newWeight) {
    for (let i = 0; i < this.meishis.length; i++) {
      //      print("this.tWeightValは"+this.tWeightVal);
      let meishi = this.meishis[i];
      if (meishi.isSelected == true) {
        if (newWeight == 0) {
          meishi.tFont = "HiraginoSans-W0";
        } else if (newWeight == 1) {
          meishi.tFont = "HiraginoSans-W1";
        } else if (newWeight == 2) {
          meishi.tFont = "HiraginoSans-W2";
        } else if (newWeight == 3) {
          meishi.tFont = "HiraginoSans-W3";
        } else if (newWeight == 4) {
          meishi.tFont = "HiraginoSans-W4";
        } else if (newWeight == 5) {
          meishi.tFont = "HiraginoSans-W5";
        } else if (newWeight == 6) {
          meishi.tFont = "HiraginoSans-W6";
        } else if (newWeight == 7) {
          meishi.tFont = "HiraginoSans-W7";
        }
      }
      //      print("meishi.tFontは"+meishi.tFont);
    }
  }

  draw() {
    if (this.hull) {
      noStroke();
      fill(0, 20);
      this.hull.draw();
    }
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      fill(0);
      noStroke();
      meishi.draw();
    }

    fill(0);
    noStroke();
    //    textSize(16);
    textAlign(CENTER, CENTER);
  }

  onDrawMode() {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      meishi.onDrawMode();
    }
  }
  offDrawMode() {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      meishi.offDrawMode();
    }
  }

  onMousePressed() {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      meishi.onMousePressed();
    }
  }
  onMouseReleased() {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      meishi.onMouseReleased();
    }
  }
  onDoubleClicked() {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      let eventOkita = meishi.onDoubleClicked();
      if (eventOkita == true) {
        return true;
      }
    }
    return false;
  }

  //指定された名前のMeishiを持っていたらそのMeishiを返す。見つからなければnullを返す
  searchMeishi(theName) {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      if (meishi.name == theName) {
        return meishi;
      }
    }
    return null;
  }
  //指定された名前のMeishiを持っていたらtrueを返す。
  hasMeishi(theName) {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];
      if (meishi.name == theName) {
        return true;
      }
    }
    return false;
  }
  resetMeishiState() {
    for (let i = 0; i < this.meishis.length; i++) {
      let meishi = this.meishis[i];

      //      meishi.tSize = 18;
      meishi.isDrawn = false;
    }
  }

}
