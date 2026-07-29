class Meishi {
  constructor() {
    this.name = "aaa";
    this.x = 0;
    this.y = 0;
    this.r = 0;
    this.fill = 0;
    this.tSize = 18;
    this.hasCircle = false;
    this.tFont = "Hiragino Kaku Gothic ProN W3";
    this.isDragging = false;  //ドラッグ中か否か
    this.isDrawn = false;   //既に描画されたかどうか
    this.isSelected = false; //選択中かどうか
    this.isActive = false; //drawモードの時に囲まれているかどうか
    this.isDrawing = false; //drawモードかどうか
  }
  draw() {
    if (this.isActive == true) {
      this.fill = 255;
      //  print("1:" + this.fill);
      fill(this.fill, 0, 0);
    }
    if (!this.isDrawn) {
      fill(this.fill, 0, 0);
      noStroke();
      //      print(this.tSize);
      textSize(this.tSize);
      textFont(this.tFont); //ここのtextFont効いてる？
      textAlign(CENTER, CENTER);
      //print("2:" + this.fill);

      text(this.name, this.x, this.y);
      if (this.hasCircle == true) {
        noFill();
        stroke(100);
        circle(this.x, this.y, this.r * 3);
      }
    }
    this.isDrawn = true;


  }
  onDrawMode() {
    this.isDrawing = true;
    print("onDrawMode");
  }
  offDrawMode() {
    this.isDrawing = false;
    print("offDrawMode");
  }


  onMousePressed() {
    if (this.isDrawing == false) {
      this.isDragging = false;
      if (this.isMouseOver() == true) { //ドラッグするかどうか
        this.isDragging = true;
      }
    }
  }
  onMouseReleased() {
    this.isDragging = false;
  }
  onDoubleClicked() {
    if (this.isDrawing == false) {
      this.isDragging = false;
      if (this.isMouseOver() == true) {
        if (this.isSelected == false) {
          this.isSelected = true;
        } else {
          this.isSelected = false;
        }
        return true;
      }
      return false;
    }
  }


  isMouseOver() {
    textFont(this.tFont);
    textSize(this.tSize);
    let w = textWidth(this.name);
    let h = textAscent() + textDescent();
    if (realMouseX >= (this.x - w / 2 + offX) * sf && realMouseX <= (this.x + w / 2 + offX) * sf && realMouseY >=
      (this.y - h / 2 + offY) * sf && realMouseY <= (this.y + h / 2 + offY) * sf) {
      return true;
    } else {
      return false;
    }
  }
}
