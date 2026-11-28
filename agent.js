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
    this.isTruncated = false;
    this.score = 0;
    this.episode = 1;
    this.stepCounter = 0;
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
      this.stepCounter++;
    }
  }

  display() {
    push();
    fill(0);
    circle(this.x, this.y, this.d);
    pop();
  }

  reset(resetX, resetY) {
    this.x = resetX;
    this.y = resetY;
    this.score = 0;
    this.hasFailed = false;
    this.isTerminated = false;
    this.isTruncated = false;
    this.episode++;
    this.stepCounter = 0;
  }

  statusLog() {
    let status;
    if (this.hasFailed) {
      status = "Failure";
    } else if (this.isTruncated) {
      status = "Truncated";
    } else {
      status = "Success";
    }
    console.log(
      "Episode",
      this.episode,
      "|",
      status,
      "| Steps:",
      this.stepCounter,
      "| Score:",
      this.score.toFixed(1)
    );
  }
}
