// ui.js

class UI {
  constructor(environment) {
    this.environment = environment;
    this.textSize = 24;
  }

  displayInfoBar(score, episode) {
    // Draw info bar
    push();
    fill(180);
    noStroke();
    const scoreBoxY =
      this.environment.walkableAreaSize + this.environment.borderOffset * 2;
    rect(0, scoreBoxY, width, height - scoreBoxY);
    pop();

    // Score info
    push();
    fill(0);
    textSize(this.textSize);
    text(
      "Score: " + score.toFixed(1),
      this.environment.borderOffset,
      CANVAS_HEIGHT - this.textSize / 2 - this.environment.borderOffset / 2
    );
    pop();

    // Episode info
    push();
    fill(0);
    textSize(this.textSize);
    textAlign(RIGHT);
    text(
      "Episode: " + episode,
      width - this.environment.borderOffset / 2,
      CANVAS_HEIGHT - this.textSize / 2 - this.environment.borderOffset / 2
    );
    pop();
  }
}
