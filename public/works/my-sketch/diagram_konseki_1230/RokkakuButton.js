class RokkakuButton {
	constructor(){
		this.x = 0;
		this.y = 0;
		this.w = 100;
		this.h = 80;
		this.dx = 30;
		this.dy = 0;
		this.imgW = 80;
		this.imgH = 80;
		this.image = null;
		this.label = "hoge";
		this.isSelected = false;

	}
	draw(){
		//画像の描画サイズの計算
		let buttonIconScaleW = this.imgW / this.image.width;
		let buttonIconScaleH = this.imgH / this.image.height;
		let buttonIconImgScale = min(buttonIconScaleW,buttonIconScaleH);
		this.imgW = this.image.width * buttonIconImgScale;
		this.imgH = this.image.height * buttonIconImgScale;
		imageMode(CENTER);

		//六角形
		colorMode(HSB);
		if(mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.h){
			fill(0,0,100,100);
		}else if(this.isSelected == true){
			fill(0,0,90,100);
		}else{
			fill(0,0,70,100);
		}


		beginShape();
		vertex(this.x + this.dx, this.y);
		vertex(this.x + this.w - this.dx, this.y);
		vertex(this.x + this.w, this.y + this.h/2);
		vertex(this.x + this.w - this.dx, this.y + this.h);
		vertex(this.x + this.dx, this.y + this.h);
		vertex(this.x, this.y + this.h/2);
		endShape(CLOSE);

		//アイコンとテキスト
		image(this.image, this.x + this.dx + this.imgW/2, this.y + this.imgH/2, this.imgW, this.imgH);
		fill(0,0,0);
		textSize(13);
		textAlign(CENTER, CENTER);
		text(this.label, this.x + this.w /2, this.y + this.h - 10);
	}
}
