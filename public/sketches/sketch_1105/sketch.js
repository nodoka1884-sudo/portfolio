let hensuu = 0;

const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
	createCanvas(DESIGN_W, DESIGN_H);
	fitCanvasToWindow();
	colorMode(HSB, 360.0, 100.0, 100.0, 100.0);
	noLoop();

	background(0.0, 0.0, 90.0, 100.0);
	stroke(40.0, 60.0, 0, 100.0);
	strokeWeight(1);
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


function draw() {
	const divX = 150;
	const divY = 100;
	const w = width / divX;
	const h = height / divY;

	for (let i = 0; i < divX; i++) {
		let x = i * w;
		for (let j = 0; j < divY; j++) {
			let y = j * h;
			let shikiso = noise(x * 0.0005 + hensuu, y * 0.00005 + hensuu);
			let saido = noise(x * 0.0005 + hensuu, y * 0.00005 + hensuu);
			let meido = noise(x * 0.0005 + hensuu, y * 0.00005 + hensuu);

			fill(shikiso * 360 + 50, saido * 100 + 10, meido * 100 + 30, 100.0);

			//	let s = noise(x * 0.05, y * 0.9);
			rect(x, y, w, h);
		}
	}
}

function touchEnded() {
	hensuu += 1000;
	redraw();
	return false;
}

function mouseClicked() {
	hensuu += 1000;
	redraw();
}
