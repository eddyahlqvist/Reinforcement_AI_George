// sketch.js

const TEST_MODE = false;
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 640;
const STEP_LIMIT = 8000;
const EPISODE_LIMIT = 1000;
const STEPS_PER_FRAME = 10;

let environment, ui, agent;
let lastRenderedEpisode = 1;
let simIsRunning = true;

function setup() {
  environment = new Environment();
  ui = new UI(environment);
  agent = new Agent(
    environment.walkableAreaCenter,
    environment.walkableAreaCenter
  );
  createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
  background(180);
  console.log("George is active.");
}

function draw() {
  for (let i = 0; i < STEPS_PER_FRAME; i++) {
    simulationStep();

    if (!simIsRunning) {
      noLoop();
      break;
    }
  }

  renderSimulation();
}

function simulationStep() {
  // Update simulation
  if (agent.isTerminated || agent.isTruncated) {
    agent.statusLog();
    if (agent.episode === EPISODE_LIMIT) {
      simIsRunning = false;
    } else {
      agent.reset(
        environment.walkableAreaCenter,
        environment.walkableAreaCenter
      );
    }
  } else {
    const previousDistance = agent.distanceTo(
      environment.exitX,
      environment.exitY
    );

    const currentState = agent.getState();
    const action = agent.selectAction(currentState);

    agent.update(action);
    const nextState = agent.getState();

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
}

function renderSimulation() {
  if (agent.episode !== lastRenderedEpisode) {
    background(180);
    lastRenderedEpisode = agent.episode;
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
