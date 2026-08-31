/* =====================================================
   NEON CITY
   FOUNDATION ENGINE
   ===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const menu =
  document.getElementById("menu");

const gameScreen =
  document.getElementById("gameScreen");

const pauseScreen =
  document.getElementById("pauseScreen");

const gameOver =
  document.getElementById("gameOver");

const characterScreen =
  document.getElementById("characterScreen");

const missionsScreen =
  document.getElementById("missionsScreen");

const settingsScreen =
  document.getElementById("settingsScreen");

const world =
  document.getElementById("world");

const objectsContainer =
  document.getElementById("objects");

const player =
  document.getElementById("player");

const playerBody =
  document.getElementById("playerBody");


/* =====================================================
   BUTTONS
===================================================== */

const playButton =
  document.getElementById("playButton");

const characterButton =
  document.getElementById("characterButton");

const missionsButton =
  document.getElementById("missionsButton");

const settingsButton =
  document.getElementById("settingsButton");

const pauseButton =
  document.getElementById("pauseButton");

const resumeButton =
  document.getElementById("resumeButton");

const pauseMenuButton =
  document.getElementById("pauseMenuButton");

const retryButton =
  document.getElementById("retryButton");

const gameOverMenuButton =
  document.getElementById("gameOverMenuButton");

const characterBack =
  document.getElementById("characterBack");

const missionsBack =
  document.getElementById("missionsBack");

const settingsBack =
  document.getElementById("settingsBack");

const soundButton =
  document.getElementById("soundButton");

const resetButton =
  document.getElementById("resetButton");


/* =====================================================
   MOBILE CONTROLS
===================================================== */

const leftControl =
  document.getElementById("leftControl");

const rightControl =
  document.getElementById("rightControl");

const jumpControl =
  document.getElementById("jumpControl");

const attackControl =
  document.getElementById("attackControl");


/* =====================================================
   SAVE DATA
===================================================== */

let save = JSON.parse(
  localStorage.getItem(
    "neonCitySave"
  )
);


/* =====================================================
   DEFAULT SAVE
===================================================== */

if (!save) {

  save = {

    coins: 0,

    level: 1,

    xp: 0,

    totalCoinsCollected: 0,

    totalKills: 0,

    bestScore: 0,

    maxHealth: 100,

    attackPower: 20,

    maxEnergy: 100,

    sound: true

  };

  saveGame();
}


/* =====================================================
   GAME STATE
===================================================== */

let gameRunning = false;

let paused = false;

let lastTime = 0;

let score = 0;

let coinsThisRun = 0;

let killsThisRun = 0;


/* =====================================================
   PLAYER STATE
===================================================== */

let playerX = 50;

let playerY = 0;

let velocityY = 0;

let gravity = 0.75;

let jumpPower = 14;

let movingLeft = false;

let movingRight = false;


/* =====================================================
   COMBAT
===================================================== */

let attackCooldown = 0;

let invincibleTimer = 0;


/* =====================================================
   GAME OBJECTS
===================================================== */

let enemies = [];

let coins = [];

let energyOrbs = [];


/* =====================================================
   TIMERS
===================================================== */

let enemySpawnTimer = 0;

let coinSpawnTimer = 0;

let energySpawnTimer = 0;

let scoreTimer = 0;


/* =====================================================
   INITIAL UI
===================================================== */

updateMenu();

updateCharacterScreen();

updateMissionScreen();


/* =====================================================
   SAVE
===================================================== */

function saveGame() {

  localStorage.setItem(
    "neonCitySave",
    JSON.stringify(save)
  );
}


/* =====================================================
   MENU
===================================================== */

function showMenu() {

  hideAllScreens();

  menu.classList.remove(
    "hidden"
  );

  updateMenu();
}


function updateMenu() {

  document.getElementById(
    "menuCoins"
  ).textContent =
    save.coins;


  document.getElementById(
    "menuLevel"
  ).textContent =
    save.level;
}


/* =====================================================
   HIDE SCREENS
===================================================== */

function hideAllScreens() {

  menu.classList.add(
    "hidden"
  );

  gameScreen.classList.add(
    "hidden"
  );

  pauseScreen.classList.add(
    "hidden"
  );

  gameOver.classList.add(
    "hidden"
  );

  characterScreen.classList.add(
    "hidden"
  );

  missionsScreen.classList.add(
    "hidden"
  );

  settingsScreen.classList.add(
    "hidden"
  );
}


/* =====================================================
   START GAME
===================================================== */

function startGame() {

  hideAllScreens();

  gameScreen.classList.remove(
    "hidden"
  );


  gameRunning = true;

  paused = false;


  score = 0;

  coinsThisRun = 0;

  killsThisRun = 0;


  playerX = 50;

  playerY = 0;

  velocityY = 0;


  attackCooldown = 0;

  invincibleTimer = 0;


  removeAllObjects();


  player.style.left =
    playerX + "%";

  player.style.bottom =
    "125px";


  enemySpawnTimer = 0;

  coinSpawnTimer = 0;

  energySpawnTimer = 0;

  scoreTimer = 0;


  updateHUD();


  lastTime =
    performance.now();


  requestAnimationFrame(
    gameLoop
  );
}


/* =====================================================
   GAME LOOP
===================================================== */

function gameLoop(time) {

  if (!gameRunning)
    return;


  if (paused) {

    lastTime = time;

    requestAnimationFrame(
      gameLoop
    );

    return;
  }


  const delta =
    Math.min(
      time - lastTime,
      40
    );


  lastTime = time;


  updatePlayer(delta);

  updateCombat(delta);

  updateSpawning(delta);

  updateEnemies(delta);

  updateCoins(delta);

  updateEnergy(delta);

  updateScore(delta);


  requestAnimationFrame(
    gameLoop
  );
}


/* =====================================================
   PLAYER
===================================================== */

function updatePlayer(delta) {

  const movement =
    0.24 * delta;


  if (movingLeft) {

    playerX -= movement;
  }


  if (movingRight) {

    playerX += movement;
  }


  playerX =
    Math.max(
      5,
      Math.min(
        95,
        playerX
      )
    );


  /* gravity */

  velocityY -=
    gravity;

  playerY +=
    velocityY;


  if (playerY <= 0) {

    playerY = 0;

    velocityY = 0;

    player.classList.remove(
      "player-jump"
    );

  } else {

    player.classList.add(
      "player-jump"
    );
  }


  player.style.left =
    playerX + "%";


  player.style.bottom =
    (
      125 +
      playerY
    ) + "px";
}


/* =====================================================
   JUMP
===================================================== */

function jump() {

  if (
    !gameRunning ||
    paused
  )
    return;


  if (
    playerY === 0
  ) {

    velocityY =
      jumpPower;
  }
}


/* =====================================================
   ATTACK
===================================================== */

function attack() {

  if (
    !gameRunning ||
    paused
  )
    return;


  if (
    attackCooldown > 0
  )
    return;


  if (
    save.maxEnergy < 10
  )
    return;


  attackCooldown =
    350;


  player.classList.add(
    "player-attack"
  );


  setTimeout(() => {

    player.classList.remove(
      "player-attack"
    );

  }, 140);


  damageNearbyEnemies();
}


/* =====================================================
   DAMAGE ENEMIES
===================================================== */

function damageNearbyEnemies() {

  const playerRect =
    player.getBoundingClientRect();


  enemies.forEach(
    enemy => {

      const enemyRect =
        enemy.element
          .getBoundingClientRect();


      const distance =
        Math.abs(
          playerRect.left -
          enemyRect.left
        );


      if (
        distance < 115
      ) {

        enemy.health -=
          save.attackPower;


        enemy.healthFill.style.width =
          Math.max(
            0,
            enemy.health /
            enemy.maxHealth *
            100
          ) + "%";


        showFloatingText(
          enemy.element,
          "-" +
          save.attackPower
        );


        if (
          enemy.health <= 0
        ) {

          defeatEnemy(
            enemy
          );
        }
      }

    }
  );
}


/* =====================================================
   SPAWN ENEMY
===================================================== */

function spawnEnemy() {

  const element =
    document.createElement(
      "div"
    );

  element.className =
    "enemy";


  const types = [
    "🤖",
    "👾",
    "🦾"
  ];


  element.textContent =
    types[
      Math.floor(
        Math.random() *
        types.length
      )
    ];


  const healthBar =
    document.createElement(
      "div"
    );

  healthBar.className =
    "enemy-health";


  const healthFill =
    document.createElement(
      "div"
    );

  healthFill.className =
    "enemy-health-fill";


  healthBar.appendChild(
    healthFill
  );

  element.appendChild(
    healthBar
  );


  const startSide =
    Math.random() < .5
      ? -8
      : 108;


  element.style.left =
    startSide + "%";


  element.style.bottom =
    "125px";


  objectsContainer.appendChild(
    element
  );


  const enemyHealth =
    40 +
    save.level * 12;


  enemies.push({

    element,

    x: startSide,

    health: enemyHealth,

    maxHealth: enemyHealth,

    healthFill

  });
}


/* =====================================================
   UPDATE ENEMIES
===================================================== */

function updateEnemies(delta) {

  const playerRect =
    player.getBoundingClientRect();


  const speed =
    0.025 +
    save.level *
    0.002;


  for (
    let i =
      enemies.length - 1;

    i >= 0;

    i--
  ) {

    const enemy =
      enemies[i];


    if (
      enemy.x <
      playerX
    ) {

      enemy.x +=
        speed * delta;

    } else {

      enemy.x -=
        speed * delta;
    }


    enemy.element.style.left =
      enemy.x + "%";


    const enemyRect =
      enemy.element
        .getBoundingClientRect();


    if (
      invincibleTimer <= 0 &&
      isColliding(
        playerRect,
        enemyRect
      )
    ) {

      damagePlayer(15);

      enemy.x +=
        enemy.x < playerX
          ? -8
          : 8;
    }


    if (
      enemy.x <
        -15 ||
      enemy.x >
        115
    ) {

      enemy.element.remove();

      enemies.splice(
        i,
        1
      );
    }
  }
}


/* =====================================================
   DEFEAT ENEMY
===================================================== */

function defeatEnemy(enemy) {

  const index =
    enemies.indexOf(
      enemy
    );


  if (
    index === -1
  )
    return;


  enemy.element.remove();

  enemies.splice(
    index,
    1
  );


  killsThisRun++;

  save.totalKills++;

  save.coins += 5;

  coinsThisRun += 5;


  addXP(25);

  saveGame();

  updateHUD();


  showFloatingMessage(
    "🤖 ENEMY DEFEATED +5 🪙"
  );
}


/* =====================================================
   PLAYER DAMAGE
===================================================== */

function damagePlayer(amount) {

  if (
    invincibleTimer > 0
  )
    return;


  invincibleTimer =
    1000;


  save.currentHealth =
    undefined;


  player.classList.add(
    "player-hit"
  );


  setTimeout(() => {

    player.classList.remove(
      "player-hit"
    );

  }, 400);


  /* runtime health */

  health -= amount;


  health =
    Math.max(
      0,
      health
    );


  updateHUD();


  if (
    health <= 0
  ) {

    endGame();
  }
}


/* =====================================================
   RUNTIME HEALTH
===================================================== */

let health =
  save.maxHealth;


/* =====================================================
   COMBAT UPDATE
===================================================== */

function updateCombat(delta) {

  attackCooldown =
    Math.max(
      0,
      attackCooldown -
      delta
    );


  invincibleTimer =
    Math.max(
      0,
      invincibleTimer -
      delta
    );
}


/* =====================================================
   SPAWNING
===================================================== */

function updateSpawning(delta) {

  enemySpawnTimer +=
    delta;

  coinSpawnTimer +=
    delta;

  energySpawnTimer +=
    delta;


  const enemyDelay =
    Math.max(
      450,
      1200 -
      save.level * 70
    );


  if (
    enemySpawnTimer >
    enemyDelay
  ) {

    spawnEnemy();

    enemySpawnTimer =
      0;
  }


  if (
    coinSpawnTimer >
    700
  ) {

    spawnCoin();

    coinSpawnTimer =
      0;
  }


  if (
    energySpawnTimer >
    5000
  ) {

    spawnEnergy();

    energySpawnTimer =
      0;
  }
}


/* =====================================================
   COINS
===================================================== */

function spawnCoin() {

  const element =
    document.createElement(
      "div"
    );

  element.className =
    "coin";

  element.textContent =
    "🪙";


  const x =
    Math.random() *
    90 + 5;


  const y =
    Math.random() *
    350 + 40;


  element.style.left =
    x + "%";

  element.style.top =
    y + "px";


  objectsContainer.appendChild(
    element
  );


  coins.push({

    element,

    x,

    y

  });
}


/* =====================================================
   UPDATE COINS
===================================================== */

function updateCoins() {

  const playerRect =
    player.getBoundingClientRect();


  for (
    let i =
      coins.length - 1;

    i >= 0;

    i--
  ) {

    const coin =
      coins[i];


    const rect =
      coin.element
        .getBoundingClientRect();


    if (
      isColliding(
        playerRect,
        rect
      )
    ) {

      save.coins++;

      save.totalCoinsCollected++;

      coinsThisRun++;


      addXP(5);

      saveGame();

      updateHUD();


      coin.element.remove();

      coins.splice(
        i,
        1
      );


      showFloatingMessage(
        "+1 🪙"
      );
    }
  }
}


/* =====================================================
   ENERGY
===================================================== */

function spawnEnergy() {

  const element =
    document.createElement(
      "div"
    );

  element.className =
    "energy-orb";

  element.textContent =
    "⚡";


  const x =
    Math.random() *
    90 + 5;


  const y =
    Math.random() *
    350 + 40;


  element.style.left =
    x + "%";

  element.style.top =
    y + "px";


  objectsContainer.appendChild(
    element
  );


  energyOrbs.push({

    element,

    x,

    y

  });
}


/* =====================================================
   UPDATE ENERGY
===================================================== */

function updateEnergy() {

  const playerRect =
    player.getBoundingClientRect();


  for (
    let i =
      energyOrbs.length - 1;

    i >= 0;

    i--
  ) {

    const orb =
      energyOrbs[i];


    const rect =
      orb.element
        .getBoundingClientRect();


    if (
      isColliding(
        playerRect,
        rect
      )
    ) {

      energy =
        Math.min(
          maxEnergyRuntime,
          energy + 30
        );


      orb.element.remove();

      energyOrbs.splice(
        i,
        1
      );


      updateHUD();


      showFloatingMessage(
        "+30 ⚡"
      );
    }
  }
}


/* =====================================================
   RUNTIME ENERGY
===================================================== */

let energy =
  save.maxEnergy;


let maxEnergyRuntime =
  save.maxEnergy;


/* =====================================================
   SCORE
===================================================== */

function updateScore(delta) {

  scoreTimer +=
    delta;


  if (
    scoreTimer >
    100
  ) {

    score++;

    scoreTimer =
      0;

    document.getElementById(
      "scoreText"
    ).textContent =
      score;
  }
}


/* =====================================================
   XP
===================================================== */

function addXP(amount) {

  save.xp +=
    amount;


  const required =
    save.level * 100;


  while (
    save.xp >= required
  ) {

    save.xp -=
      save.level * 100;

    save.level++;

    showFloatingMessage(
      "🎉 LEVEL " +
      save.level
    );
  }


  saveGame();

  updateHUD();
}


/* =====================================================
   HUD
===================================================== */

function updateHUD() {

  document.getElementById(
    "levelText"
  ).textContent =
    save.level;


  document.getElementById(
    "gameCoins"
  ).textContent =
    save.coins;


  document.getElementById(
    "scoreText"
  ).textContent =
    score;


  const healthPercent =
    health /
    save.maxHealth *
    100;


  document.getElementById(
    "healthBar"
  ).style.width =
    Math.max(
      0,
      healthPercent
    ) + "%";


  const energyPercent =
    energy /
    maxEnergyRuntime *
    100;


  document.getElementById(
    "energyBar"
  ).style.width =
    Math.max(
      0,
      energyPercent
    ) + "%";


  const required =
    save.level * 100;


  document.getElementById(
    "xpBar"
  ).style.width =
    Math.min(
      100,
      save.xp /
      required *
      100
    ) + "%";
}


/* =====================================================
   FLOATING TEXT
===================================================== */

function showFloatingText(
  target,
  text
) {

  const element =
    document.createElement(
      "div"
    );

  element.className =
    "floating-text";

  element.textContent =
    text;


  const targetRect =
    target.getBoundingClientRect();

  const worldRect =
    world.getBoundingClientRect();


  element.style.left =
    (
      targetRect.left -
      worldRect.left
    ) + "px";


  element.style.top =
    (
      targetRect.top -
      worldRect.top
    ) + "px";


  document
    .getElementById(
      "floatingTexts"
    )
    .appendChild(
      element
    );


  setTimeout(() => {

    element.remove();

  }, 700);
}


function showFloatingMessage(
  text
) {

  const element =
    document.createElement(
      "div"
    );

  element.className =
    "floating-text";

  element.textContent =
    text;

  element.style.left =
    "50%";

  element.style.top =
    "30%";

  element.style.transform =
    "translateX(-50%)";


  document
    .getElementById(
      "floatingTexts"
    )
    .appendChild(
      element
    );


  setTimeout(() => {

    element.remove();

  }, 800);
}


/* =====================================================
   COLLISION
===================================================== */

function isColliding(
  a,
  b
) {

  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}


/* =====================================================
   END GAME
===================================================== */

function endGame() {

  gameRunning =
    false;


  if (
    score >
    save.bestScore
  ) {

    save.bestScore =
      score;
  }


  saveGame();


  document.getElementById(
    "finalScore"
  ).textContent =
    score;


  document.getElementById(
    "finalCoins"
  ).textContent =
    coinsThisRun;


  document.getElementById(
    "finalKills"
  ).textContent =
    killsThisRun;


  gameOver.classList.remove(
    "hidden"
  );
}


/* =====================================================
   REMOVE OBJECTS
===================================================== */

function removeAllObjects() {

  enemies.forEach(
    enemy =>
      enemy.element.remove()
  );


  coins.forEach(
    coin =>
      coin.element.remove()
  );


  energyOrbs.forEach(
    orb =>
      orb.element.remove()
  );


  enemies = [];

  coins = [];

  energyOrbs = [];
}


/* =====================================================
   PAUSE
===================================================== */

function pauseGame() {

  if (
    !gameRunning
  )
    return;


  paused =
    true;


  pauseScreen.classList.remove(
    "hidden"
  );
}


function resumeGame() {

  paused =
    false;


  pauseScreen.classList.add(
    "hidden"
  );
}


/* =====================================================
   CHARACTER SCREEN
===================================================== */

function openCharacter() {

  hideAllScreens();

  characterScreen.classList.remove(
    "hidden"
  );

  updateCharacterScreen();
}


function updateCharacterScreen() {

  document.getElementById(
    "characterLevel"
  ).textContent =
    save.level;


  document.getElementById(
    "healthStat"
  ).textContent =
    save.maxHealth;


  document.getElementById(
    "attackStat"
  ).textContent =
    save.attackPower;


  document.getElementById(
    "energyStat"
  ).textContent =
    save.maxEnergy;
}


/* =====================================================
   MISSIONS
===================================================== */

function openMissions() {

  hideAllScreens();

  missionsScreen.classList.remove(
    "hidden"
  );

  updateMissionScreen();
}


function updateMissionScreen() {

  const coins =
    Math.min(
      save.totalCoinsCollected,
      25
    );


  const kills =
    Math.min(
      save.totalKills,
      15
    );


  const lvl =
    Math.min(
      save.level,
      5
    );


  document.getElementById(
    "coinMissionText"
  ).textContent =
    coins + " / 25";


  document.getElementById(
    "killMissionText"
  ).textContent =
    kills + " / 15";


  document.getElementById(
    "levelMissionText"
  ).textContent =
    "Level " +
    lvl +
    " / 5";


  document.getElementById(
    "coinMissionBar"
  ).style.width =
    (
      coins / 25 * 100
    ) + "%";


  document.getElementById(
    "killMissionBar"
  ).style.width =
    (
      kills / 15 * 100
    ) + "%";


  document.getElementById(
    "levelMissionBar"
  ).style.width =
    (
      lvl / 5 * 100
    ) + "%";
}


/* =====================================================
   SETTINGS
===================================================== */

function openSettings() {

  hideAllScreens();

  settingsScreen.classList.remove(
    "hidden"
  );

  updateSoundButton();
}


function updateSoundButton() {

  soundButton.textContent =
    save.sound
      ? "🔊 SOUND: ON"
      : "🔇 SOUND: OFF";
}


/* =====================================================
   RESET
===================================================== */

function resetSave() {

  const confirmReset =
    confirm(
      "Reset all Neon City progress?"
    );


  if (
    !confirmReset
  )
    return;


  localStorage.removeItem(
    "neonCitySave"
  );


  location.reload();
}


/* =====================================================
   KEYBOARD
===================================================== */

document.addEventListener(
  "keydown",
  event => {

    const key =
      event.key.toLowerCase();


    if (
      key === "a" ||
      event.key ===
      "ArrowLeft"
    ) {

      movingLeft =
        true;
    }


    if (
      key === "d" ||
      event.key ===
      "ArrowRight"
    ) {

      movingRight =
        true;
    }


    if (
      key === "w" ||
      event.key ===
      "ArrowUp" ||
      event.code ===
      "Space"
    ) {

      jump();
    }


    if (
      key === "j"
    ) {

      attack();
    }


    if (
      event.key ===
      "Escape"
    ) {

      if (
        paused
      ) {

        resumeGame();

      } else {

        pauseGame();
      }
    }
  }
);


document.addEventListener(
  "keyup",
  event => {

    const key =
      event.key.toLowerCase();


    if (
      key === "a" ||
      event.key ===
      "ArrowLeft"
    ) {

      movingLeft =
        false;
    }


    if (
      key === "d" ||
      event.key ===
      "ArrowRight"
    ) {

      movingRight =
        false;
    }
  }
);


/* =====================================================
   MOBILE CONTROLS
===================================================== */

function holdButton(
  button,
  start,
  stop
) {

  button.addEventListener(
    "pointerdown",
    event => {

      event.preventDefault();

      start();
    }
  );


  button.addEventListener(
    "pointerup",
    event => {

      event.preventDefault();

      stop();
    }
  );


  button.addEventListener(
    "pointerleave",
    stop
  );
}


holdButton(
  leftControl,

  () =>
    movingLeft = true,

  () =>
    movingLeft = false
);


holdButton(
  rightControl,

  () =>
    movingRight = true,

  () =>
    movingRight = false
);


jumpControl.addEventListener(
  "pointerdown",
  jump
);


attackControl.addEventListener(
  "pointerdown",
  attack
);


/* =====================================================
   BUTTON EVENTS
===================================================== */

playButton.onclick =
  startGame;


characterButton.onclick =
  openCharacter;


missionsButton.onclick =
  openMissions;


settingsButton.onclick =
  openSettings;


pauseButton.onclick =
  pauseGame;


resumeButton.onclick =
  resumeGame;


pauseMenuButton.onclick =
  () => {

    gameRunning =
      false;

    showMenu();
  };


retryButton.onclick =
  startGame;


gameOverMenuButton.onclick =
  showMenu;


characterBack.onclick =
  showMenu;


missionsBack.onclick =
  showMenu;


settingsBack.onclick =
  showMenu;


soundButton.onclick =
  () => {

    save.sound =
      !save.sound;

    saveGame();

    updateSoundButton();
  };


resetButton.onclick =
  resetSave;


/* =====================================================
   INITIAL UPDATE
===================================================== */

updateHUD();

updateMenu();

updateCharacterScreen();

updateMissionScreen();
