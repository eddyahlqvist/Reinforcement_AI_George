// environment.js

class Environment {
  constructor() {
    const exitMargin = 30;
    this.borderOffset = 10;
    this.walkableAreaSize = CANVAS_WIDTH - this.borderOffset * 2;
    this.walkableAreaCenter = this.walkableAreaSize / 2 + this.borderOffset;
    this.exitDiameter = 15;
    this.exitX =
      CANVAS_WIDTH - this.borderOffset - this.exitDiameter / 2 - exitMargin;
    this.exitY = this.borderOffset + this.exitDiameter / 2 + exitMargin;
  }

  checkWallCollision(agent) {
    const minimum = this.borderOffset;
    const maximum = this.borderOffset + this.walkableAreaSize;

    return (
      agent.x - agent.r <= minimum ||
      agent.x + agent.r >= maximum ||
      agent.y - agent.r <= minimum ||
      agent.y + agent.r >= maximum
    );
  }

  checkExitCollision(agent) {
    return (
      agent.distanceTo(this.exitX, this.exitY) <=
      agent.r + this.exitDiameter / 2
    );
  }

  displayWalkableArea() {
    fill(120, 20);
    square(this.borderOffset, this.borderOffset, this.walkableAreaSize);
  }

  displayExit() {
    push();
    noStroke();

    fill(0);
    circle(this.exitX, this.exitY, this.exitDiameter);

    fill(120);
    circle(this.exitX, this.exitY, this.exitDiameter - 4);

    pop();
  }
}
