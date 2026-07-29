let looping = true;
let pX = 0;
let pY = 0;
const pStep = 15;
const pSize = pStep;
let r;
let g;
let b;

const DESIGN_W = 1920;
const DESIGN_H = 1200;

function setup() {
	createCanvas(DESIGN_W, DESIGN_H);
	fitCanvasToWindow();
	stroke(0);
	background(0);
	frameRate(5);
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
	// afterimage effect
	fill(0, 40);
	rect(0, 0, width, height);
	colorMode(HSB, 100);

	translate(width * 0.5, height * 0.5);

	// random walk
	let direction = random(-2.0, 2.0);
	direction = direction == 0 ? 2.0 : direction / abs(direction); //abs()は絶対値 ?ってなに
	if (random(2.0) < 1.0) {  // consider aspect ratio
		pX += direction * pStep;
		r = noise(pX * 0.5, pY * 0.5);
		g = noise(pX * 0.05, pY * 0.05);
		//  b = noise(pX * 0.005,pY * 0.005);

		fill(r * 100, g * 100, 100);
	} else {
		pY += direction * pStep;
		r = noise(pX * 0.5, pY * 0.5);
		g = noise(pX * 0.05, pY * 0.05);
		//  b = noise(pX * 0.005,pY * 0.005);

		fill(r * 100, g * 100, 100);
	}

	// out of border
	if (abs(pX) > width * 0.5) {
		pX -= direction * pStep;
	}
	if (abs(pY) > height * 0.5) {
		pY -= direction * pStep;
	}
	//ellipse(pX, pY, pSize, pSize);



	// draw walker
	//fill(100);
	textSize(25);
	textAlign(CENTER, CENTER);
	text("ホニャ", pX, pY);
}

function mouseClicked() {
	if (looping) {
		looping = false;
		noLoop();
	} else {
		looping = true;
		loop();
	}
}
