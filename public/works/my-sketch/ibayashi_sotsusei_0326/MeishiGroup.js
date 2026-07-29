class MeishiGroup{
  constructor(){
    this.meishis = new Array(0);
    this.x = 0;
    this.y = 0;
    this.r = 0;
    this.id = -1;
    this.tSize = 18;
    this.cWeight = 1;
    this.kakudo = 0;
    this.hasCircle = false;
    this.hasMeishiCircle = false;
  }
  draw(){
    //    if(this.meishis.length>1){//meishiの数が複数になったとき
    if(this.hasCircle == true){
      //      fill(255);
      if(this.hasFill == true){
        fill(255);
        stroke(100);
      }else{
        noFill();
        stroke(100);
      }
      strokeWeight(this.cWeight);
      circle(this.x,this.y,this.r*3);
      //    }
    }


    let zure = 0;
    if(this.meishis.length % 2 == 0){
      zure = - TWO_PI / this.meishis.length / 2;
    }
    for(let i = 0; i < this.meishis.length; i++){
      let meishi = this.meishis[i]; //名詞をひとつ取得
      let angle = -(TWO_PI / this.meishis.length * (i+1) + zure + this.kakudo); //角度
      if(this.meishis.length == 1){
        meishi.x = this.x;
        meishi.y = this.y;
      }else{
        if(this.hasMeishiCircle == true){
          meishi.r = this.r  /3;
          meishi.hasCircle = true;
        }
        meishi.x = this.x + this.r * cos(angle);
        meishi.y = this.y + this.r * sin(angle);
      }
      meishi.tSize = this.tSize;
      meishi.draw();
    }
  }
}
