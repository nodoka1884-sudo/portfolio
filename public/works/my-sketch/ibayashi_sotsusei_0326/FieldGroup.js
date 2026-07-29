class FieldGroup {
  constructor(id, div){
    this.div = div;
    this.meishi = createInput();
    this.meishi.attribute("name", "meishi");
    this.meishi.attribute("id", "meishi-" + id);
    this.meishi.parent(this.div);
    this.joshi = createSelect();
    this.joshi.attribute("name", "joshi");
    this.joshi.option("");
    this.joshi.attribute("id", "joshi-" + id);
    this.joshi.parent(this.div);
    this.jutsugo = createSelect();
    this.jutsugo.attribute("name", "jutsugo");
    this.jutsugo.attribute("id", "jutsugo-" + id);
    this.jutsugo.option("");
    this.jutsugo.hide();
    this.jutsugo.parent(this.div);
    this.meishi.size(100);
    this.id = id;
    this.x = 0;
    this.y = 0;
  }
  setAction(action){
    this.meishi.changed(action); //changed 変わった時にイベント(action)を起こしてねってやつ
    this.joshi.changed(action);
    this.jutsugo.changed(action);
  }
  setPosition(xx, yy){
    this.x = xx;
    this.y = yy;
    this.meishi.position(xx, yy);
    this.joshi.position(this.meishi.position().x + this.meishi.width + 10, yy);
    if(this.joshi.value() == "は"){
      this.jutsugo.position(this.joshi.position().x + this.joshi.width + 24, yy);
    }else{
      this.jutsugo.position(this.joshi.position().x + this.joshi.width + 60, yy);
    }
  }
}
