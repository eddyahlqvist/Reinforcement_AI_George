// agent.js

class Agent {
  constructor(x, y) {
    this.qTable = new Map();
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
    this.epsilon = 0.1; // exploration rate
  }

  distanceTo(x, y) {
    return dist(this.x, this.y, x, y);
  }

  selectAction(state) {
    const randomExplore = random(1);
    if (randomExplore < this.epsilon) {
      return floor(random(4));
    }

    const qValues = this.getQValues(state);
    const bestQValue = Math.max(...qValues);
    const indexes = [];

    for (let i = 0; i < qValues.length; i++) {
      if (qValues[i] === bestQValue) {
        indexes.push(i);
      }
    }

    return random(indexes);
  }

  learn(currentState, action, reward, nextState) {
    const discountFactor = 0.9;
    const learningRate = 0.1;

    const currentQValues = this.getQValues(currentState);
    const oldQ = currentQValues[action];

    let bestNextQ = 0;

    if (!this.isTerminated) {
      const nextQValues = this.getQValues(nextState);
      bestNextQ = Math.max(...nextQValues);
    }

    const target = reward + discountFactor * bestNextQ;
    const error = target - oldQ;
    const newQ = oldQ + learningRate * error;

    currentQValues[action] = newQ;
  }

  update(action) {
    if (TEST_MODE) {
      if (mouseIsPressed) {
        this.x = mouseX;
        this.y = mouseY;
      }
    } else {
      switch (action) {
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

  getState() {
    return `${this.x},${this.y}`;
  }

  getQValues(state) {
    if (!this.qTable.has(state)) {
      this.qTable.set(state, [0, 0, 0, 0]);
    }
    return this.qTable.get(state);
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
