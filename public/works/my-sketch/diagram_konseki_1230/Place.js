class Place{
  constructor(){
    this.x = 0;
    this.y = 0;
    this.ix = 0;
    this.iy = 0;
    this.r = 0;
    this.ir = 0;
    this.ox = 0;
    this.oy = 0;
    this.date = "";
    this.category = "";
    this.monoCategory = "";
    this.taiken = "";
    this.taikens = new Array();
    this.img = null;
    this.imgPath = "";
    this.oImg = null; //オリジナルサイズ
    this.oImgPath ="";
    this.isHidden = true;
    this.svg = "";
    this.bihin = null;
    this.gazai = null;
    this.gomi = null;
    this.nichiyouhin = null;
    this.sakuhin = null;
    this.shizenbutsu = null;
    this.kougu = null;
    this.shoumouhin = null;
    this.sign = null;
    this.hisseki = null;
    this.sonota = null;
    this.icon = null;
    this.zIndex = 0.0;  //重なりの順序（大きいほど手前）
    this.imgW = 0.0;  //画像の描画用の幅
    this.imgH = 0.0;  //画像の描画用の高さ
    this.oImgW = 0.0;
    this.oImgH = 0.0;
    this.kaisetsu = "";
    this.iconW = 0.0;
    this.iconH = 0.0;
    this.iconIW = 0.0;
    this.iconIH = 0.0;

  }
}
