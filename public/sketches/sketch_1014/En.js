class En{
  constructor(){
    this.x = 0;
    this.y = 0;
    this.r = 0;

    this.ix = 0;
    this.iy = 0;
    this.ir = 0;
  }
  update(){
    this.x = this.x + (this.ix - this.x)/20.0;
    this.y = this.y + (this.iy - this.y)/20.0;
    this.r = this.r + (this.ir - this.r)/20.0;
  }
}
