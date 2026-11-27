// agent.js

class Agent {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.d = 8;
    this.r = this.d / 2;
    this.speed = 5;
    this.hasFailed = false;
    this.isTerminated = false;
    this.score = 0;
    this.episode = 1;
  }

  distanceTo(x, y) {
    return dist(this.x, this.y, x, y);
  }

  update() {
    if (TEST_MODE) {
      if (mouseIsPressed) {
        this.x = mouseX;
        this.y = mouseY;
      }
    } else {
      const direction = floor(random(4));

      switch (direction) {
        case 0:
          this.y -= this.speed;
          break;
        case 1:
          this.y += this.speed;
          break;
        case 2:
          this.x -= this.speed;
          break;
        case 3:
          this.x += this.speed;
          break;
      }
    }
  }

  display() {
    push();
    fill(0);
    circle(this.x, this.y, this.d);
    pop();
  }

  statusLog() {
    console.log("agent.hasFailed: " + this.hasFailed);
    console.log("agent.isTerminated: " + this.isTerminated);
  }
}
