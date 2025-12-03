class NoisyCircle {
  constructor(x, y, r) {
    this.x = x;
    this.y = y;
    this.r = r;

    this.xoff = random(1000);
    this.yoff = random(2000);
  }

  update() {

    this.x = noise(this.xoff) * width;
    this.y = noise(this.yoff) * height;

    this.xoff += 0.01;
    this.yoff += 0.01;
  }

  show() {
    noStroke();
    fill(255, 150, 30);
    circle(this.x, this.y, this.r * 2);
  }
}