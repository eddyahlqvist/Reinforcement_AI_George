// sketch.js

const TEST_MODE = true;
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 640;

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
  if (!agent.isTerminated) {
    const previousDistance = agent.distanceTo(
      environment.exitX,
      environment.exitY
    );

    agent.update();

    const currentDistance = agent.distanceTo(
      environment.exitX,
      environment.exitY
    );
    const reward = previousDistance - currentDistance;

    agent.score += reward;

    if (environment.checkExitCollision(agent)) {
      agent.isTerminated = true;
      agent.statusLog();
    } else if (environment.checkWallCollision(agent)) {
      agent.hasFailed = true;
      agent.isTerminated = true;
      agent.statusLog();
    }
  }

  // Render environment and UI
  environment.displayWalkableArea();
  environment.displayExit();
  ui.displayInfoBar(agent.score, agent.episode);

  // Render agent
  if (!agent.isTerminated) {
    agent.display();
  }
}
