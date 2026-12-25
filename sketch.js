// sketch.js

const TEST_MODE = false;
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 640;
const STEP_LIMIT = 8000;
const EPISODE_LIMIT = 1000;

let environment, ui, agent;

function setup() {
  environment = new Environment();
  ui = new UI(environment);
  agent = new Agent(
    environment.walkableAreaCenter,
    environment.walkableAreaCenter
  );
  createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
  background(180);
}

function draw() {
  // Update simulation

  if (agent.isTerminated || agent.isTruncated) {
    agent.statusLog();
    if (agent.episode === EPISODE_LIMIT) {
      noLoop();
    } else {
      agent.reset(
        environment.walkableAreaCenter,
        environment.walkableAreaCenter
      );
      background(180);
    }
  } else {
    const previousDistance = agent.distanceTo(
      environment.exitX,
      environment.exitY
    );

    const currentState = agent.getState();
    const action = agent.selectAction(currentState);
    // agent.getQValues(currentState);
    agent.update(action);
    const nextState = agent.getState();
    // console.log(currentState, action, nextState);

    const currentDistance = agent.distanceTo(
      environment.exitX,
      environment.exitY
    );
    const reward = previousDistance - currentDistance;
    
    agent.score += reward;

    if (environment.checkExitCollision(agent)) {
      agent.isTerminated = true;
    } else if (environment.checkWallCollision(agent)) {
      agent.hasFailed = true;
      agent.isTerminated = true;
    } else if (agent.stepCounter >= STEP_LIMIT) {
      agent.isTruncated = true;
    }
    
    if (!TEST_MODE) {
    agent.learn(currentState, action, reward, nextState);
    }
  }

  // Render environment and UI
  environment.displayWalkableArea();
  environment.displayExit();
  ui.displayInfoBar(agent.score, agent.episode);

  // Render agent
  if (!agent.isTerminated && !agent.isTruncated) {
    agent.display();
  }
}
