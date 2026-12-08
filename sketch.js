//I referenced a small adventure game sketch from the internet and put my own code into it
//this is the reference: https://editor.p5js.org/hosken/full/m1j3x42xF
// chapters
let beginning, prince, princess, fox, owl, mirage, scorpion, crystal, odd, quicksand, desert, erratic, mirror, serene, ritual, attack, surrender;
//sound
let backgroundMusic = new Audio('main theme.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.2;

let battleMusicDesert = new Audio('desert theme.mp3');
battleMusicDesert.loop = true;
battleMusicDesert.volume = 0.7;

let battleMusicForest = new Audio('forest theme.mp3');
battleMusicForest.loop = true;
battleMusicForest.volume = 0.4;

let winMusic = new Audio('win theme.mp3');
winMusic.loop = true;
winMusic.volume = 0.2;

let loseMusic = new Audio('lose theme.mp3');
loseMusic.loop = true;
loseMusic.volume = 0.2; 

let musicStarted = false;
let princeImage, princessImage, princePixel, princessPixel;
let foxImage, owlImage; // companion images
let foxPixel, owlPixel; // companion sprites
let swordImage, spearImage, swordPixel, spearPixel; // weapon images + sprites
//boss images
let direCrowImage, diavolImage, desertSpiritImage, eterneanImage, forestScourgeImage, gigantesImage, oddReflectionImage, sandEaterImage;
//battle sprites
let diavolSprite, desertSpiritSprite, direCrowSprite, eterneanSprite, forestScourgeSprite, gigantesSprite, oddReflectionSprite, sandEaterSprite;
let princeSwordBack, princeSpearBack, princessBack, foxBack, owlBack;

//player choices
let hero = null;      // 'prince' or 'princess'
let weapon = null;    // 'sword' or 'spear'
let companion = null; // 'fox' or 'owl'

//battle
let inBattle = false;
let battleBoss = null; // boss sprite for the current fight
let bossHP = 3;
let hitTimer = 0;      // short flash when the boss is hit

//player health
let playerHP = 3;
let playerHitTimer = 0; 

// combat mechanic
let sliderActive = false; 
let sliderX = 0;          
let sliderSpeed = 8;       
let barW = 600;           
let barH = 24;
let barX = (1280 - 600) / 2; 
let barY = 500;           
let greenW = 70;         
let attacker = null;      

//attack animation
let attackGif;
let attackSize = 320;      
let attackPlaying = false;
let lastGifFrame = 0;       
let attackDraws = 0;       

let pixelSize = 100; 
let alpha1 = 0;
let alpha2 = 0;
let lastSection = null; // detects when the chapter changes

option1X = 50, option1Y = 200, option2X = 200, option2Y = 200;

//Create a variable to keep track of the current chapter of the story.
let current;


async function setup() {
  createCanvas(1280, 720);
   noSmooth();
  princessImage = await loadImage('https://i.imgur.com/FuBrtrp.png');
  princeImage = await loadImage('https://i.imgur.com/t86YzsM.png');
  princessPixel = await loadImage('https://i.imgur.com/dz8JMlE.png');
  princePixel = await loadImage('https://i.imgur.com/1HwaAeV.png');
  foxImage = await loadImage('https://i.imgur.com/noZXNZQ.png'); 
  owlImage = await loadImage('https://i.imgur.com/GL8KIRJ.png');
  foxPixel = await loadImage('https://i.imgur.com/KScLN3J.png'); 
  owlPixel = await loadImage('https://i.imgur.com/IgNxppr.png');
  swordImage = await loadImage('https://i.imgur.com/BGQHPnL.png'); 
  swordPixel = await loadImage('https://i.imgur.com/sPEzjEs.png'); 
  spearImage = await loadImage('https://i.imgur.com/5iuqujE.png'); 
  spearPixel = await loadImage('https://i.imgur.com/Dc0kTHZ.png'); 
  //boss images
  direCrowImage = await loadImage('https://i.imgur.com/oSy5Vsg.png');
  diavolImage = await loadImage('https://i.imgur.com/hMXJrFR.png');
  desertSpiritImage = await loadImage('https://i.imgur.com/K18nIU3.png');
  eterneanImage = await loadImage('https://i.imgur.com/GsnlBfy.png');
  forestScourgeImage = await loadImage('https://i.imgur.com/Uby2TIe.png');
  gigantesImage = await loadImage('https://i.imgur.com/1Qrv6kZ.png');
  oddReflectionImage = await loadImage('https://i.imgur.com/YODXJLw.png');
  sandEaterImage = await loadImage('https://i.imgur.com/nZrMbLl.png');
  //battle sprites
  diavolSprite = await loadImage('https://i.imgur.com/Y44YlAG.png');
  desertSpiritSprite = await loadImage('https://i.imgur.com/56AOkjU.png');
  direCrowSprite = await loadImage('https://i.imgur.com/nKA72lb.png');
  eterneanSprite = await loadImage('https://i.imgur.com/BLKVBSt.png');
  forestScourgeSprite = await loadImage('https://i.imgur.com/sajuZBR.png');
  gigantesSprite = await loadImage('https://i.imgur.com/gkgr8C5.png');
  oddReflectionSprite = await loadImage('https://i.imgur.com/3jS7P1v.png');
  sandEaterSprite = await loadImage('https://i.imgur.com/oLeG8hi.png');
  princeSwordBack = await loadImage('https://i.imgur.com/souhW9E.png');
  princeSpearBack = await loadImage('https://i.imgur.com/qZE67VS.png');
  princessBack = await loadImage('https://i.imgur.com/uqD6dQt.png');
  foxBack = await loadImage('https://i.imgur.com/YcG7yRj.png');
  owlBack = await loadImage('https://i.imgur.com/9LNkDqo.png');
  attackGif = await loadImage('https://i.imgur.com/9Pyyabv.gif');
  
  createStory();

  current = beginning;
  console.log(current)
}

function draw() {
  updateMusic(); 
  background(0);

  // calls battle scene 
  if (inBattle) {
    drawBattle();
    return;
  }

  hoverImages(); // makes fading images 

  fill(255, 0, 0);
  
  // Draw the text for the current option on the screen
  fill(255)
  text(current.text, 50, 50);
  
  if(hoverCheck(current.option1,option1X,option1Y)){
    fill(255,200,0)
  }else {
    fill(255)
  }
  text(current.option1, option1X, option1Y);
  if(hoverCheck(current.option2,option2X,option2Y)){
    fill(255,200,0)
  }else {
    fill(255)
  }
  text(current.option2, option2X, option2Y);
 if (current !== lastSection) {
    alpha1 = 0;
    alpha2 = 0;
    lastSection = current;
  }
}
//checks to see if mouse is over the text
function hoverCheck(label, x, y) {
  let w = textWidth(label);
  let top = y - textAscent();
  let bottom = y + textDescent();
  return mouseX > x && mouseX < x + w && mouseY > top && mouseY < bottom;
}

// picks images to fade based on current 
function hoverImages() {
  let hover1 = hoverCheck(current.option1, option1X, option1Y);
  let hover2 = hoverCheck(current.option2, option2X, option2Y);

  if (current === beginning) {
    alpha1 = fadeImage(princeImage, alpha1, hover1, 500, 10);
    alpha2 = fadeImage(princessImage, alpha2, hover2, 500, 10);
  }
  if (current === beginning) {
  image(princePixel, option1X, option1Y - pixelSize - 30, pixelSize, pixelSize);
  image(princessPixel, option2X, option2Y - pixelSize - 30, pixelSize, pixelSize);
}
  // choice Princess 
  if (current === princess) {
    alpha1 = fadeImage(foxImage, alpha1, hover1, 500, 10);
    alpha2 = fadeImage(owlImage, alpha2, hover2, 500, 10);
    image(foxPixel, option1X, option1Y - pixelSize - 30, pixelSize, pixelSize);
    image(owlPixel, option2X, option2Y - pixelSize - 30, pixelSize, pixelSize);
  }
  // choice Prince 
  if (current === prince) {
    alpha1 = fadeImage(swordImage, alpha1, hover1, 500, 10);
    alpha2 = fadeImage(spearImage, alpha2, hover2, 500, 10);
    image(swordPixel, option1X, option1Y - pixelSize - 30, pixelSize, pixelSize);
    image(spearPixel, option2X, option2Y - pixelSize - 30, pixelSize, pixelSize);
  }
  // boss preview if hover over attack 
  let bossImage = null;
  if (current === erratic)   bossImage = direCrowImage;      // Erratic Wildwood - The Dire Crow
  if (current === ritual)    bossImage = forestScourgeImage; // Ritual Grounds - The Forest Scourge
  if (current === quicksand) bossImage = sandEaterImage;     // Quicksand Valley - The Sand Eater
  if (current === odd)       bossImage = eterneanImage;      // Odd Grotto - The Eternean
  if (current === mirror)    bossImage = oddReflectionImage; // Mirror Grotto - The Odd Reflection
  if (current === desert)    bossImage = desertSpiritImage;  // Desert Ruins - The Desert Spirit
  if (current === crystal)   bossImage = diavolImage;        // Crystal Spires - The Diavol
  if (current === serene)    bossImage = gigantesImage;      // Serene Sylvan - The Gigantes
  if (bossImage) {
    alpha1 = fadeImage(bossImage, alpha1, hover1, 500, 10);
  }
}


// fades out image when mouse not hovering 
function fadeImage(img, alpha, hovering, x, y) {
  if (hovering) {
    alpha = min(alpha + 10, 255);
  } else {
    alpha = max(alpha - 10, 0);
  }
  if (alpha > 0) {
    tint(255, alpha);
    // scale the image to fit
    
    let boxW = width - x;
    let boxH = 720;
    let s = min(boxW / img.width, boxH / img.height);
    let w = img.width * s;
    let h = img.height * s;
    image(img, x, y, w, h);
    noTint();
  }
  return alpha;

}

function resetGame(){
  current = beginning; 
  hero = null;
  weapon = null;
  companion = null;
  inBattle = false;
  sliderActive = false;
  attackPlaying = false;
  playerHP = 3;
}
function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  backgroundMusic.play()
    .then(() => print("music playing!"))
    .catch(err => print("music error: " + err.name + " - " + err.message));
}
function updateMusic() {
  if (!musicStarted) return; 
  // decide which track should be playing right now
  let wanted = backgroundMusic;
  if ([desert, quicksand, odd, crystal].includes(current)) wanted = battleMusicDesert;
  if ([ritual, erratic, serene, mirror].includes(current)) wanted = battleMusicForest;
  if (current === attack) wanted = winMusic;
  if (current === surrender) wanted = loseMusic;
  for (let track of [backgroundMusic, battleMusicDesert, battleMusicForest, winMusic, loseMusic]) {
    if (track === wanted) {
      if (track.paused) track.play().catch(() => {});
    } else if (!track.paused) {
      track.pause();
      track.currentTime = 0;
    }
  }
}

// displays the boss per its specific section
function getBossSprite(section) {
  if (section === erratic)   return direCrowSprite;      // Erratic Wildwood - The Dire Crow
  if (section === ritual)    return forestScourgeSprite; // Ritual Grounds - The Forest Scourge
  if (section === quicksand) return sandEaterSprite;     // Quicksand Valley - The Sand Eater
  if (section === odd)       return eterneanSprite;      // Odd Grotto - The Eternean
  if (section === mirror)    return oddReflectionSprite; // Mirror Grotto - The Odd Reflection
  if (section === desert)    return desertSpiritSprite;  // Desert Ruins - The Desert Spirit
  if (section === crystal)   return diavolSprite;        // Crystal Spires - The Diavol
  if (section === serene)    return gigantesSprite;      // Serene Sylvan - The Gigantes
  return null;
}

// boss fight setup
function startBattle() {
  battleBoss = getBossSprite(current);
  bossHP = 3;
  playerHP = 3;      
  hitTimer = 0;
  playerHitTimer = 0; 
  sliderActive = false;
  attackPlaying = false;
  inBattle = true;
}

// draws sprite
function drawSprite(img, cx, bottomY, h) {
  let w = h * (img.width / img.height);
  image(img, cx - w / 2, bottomY - h, w, h);
}

// attack gif function
function drawAttack(cx, cy) {
  let h = attackSize;
  let w = h * (attackGif.width / attackGif.height);
  image(attackGif, cx - w / 2, cy - h / 2, w, h);
  attackDraws++;

  let frame = attackGif.getCurrentFrame();
  let looped = frame < lastGifFrame;          
  let oneFrameGif = attackGif.numFrames() <= 1 && attackDraws > 30;
  lastGifFrame = frame;

  if (looped || oneFrameGif) {
    
    attackPlaying = false;

    if (attacker === 'player') {
      
      bossHP--;
      hitTimer = 8;
      if (bossHP <= 0) {
        inBattle = false;
        current = attack; 
      }
    } else {
      
      playerHP--;
      playerHitTimer = 8;
      if (playerHP <= 0) {
        inBattle = false;
        current = surrender; 
      }
    }
  }
}

// slider bar mechanic 
function drawSliderBar() {
  // back and forth mechanic 
  sliderX += sliderSpeed;
  if (sliderX > barW || sliderX < 0) {
    sliderSpeed = -sliderSpeed;
    sliderX = constrain(sliderX, 0, barW);
  }

  push();
  noStroke();
  fill(200, 40, 40);
  rect(barX, barY, barW, barH);
  fill(40, 200, 60);
  rect(barX + barW / 2 - greenW / 2, barY, greenW, barH);
  fill(255);
  rect(barX + sliderX - 4, barY - 8, 8, barH + 16);
  pop();
}

function sliderInGreen() {
  let greenLeft = barW / 2 - greenW / 2;
  let greenRight = barW / 2 + greenW / 2;
  return sliderX >= greenLeft && sliderX <= greenRight;
}

//battle scene
function drawBattle() {
  // boss: fit inside the top part of the screen
  let maxW = 900;
  let maxH = 460;
  let s = min(maxW / battleBoss.width, maxH / battleBoss.height);
  let bw = battleBoss.width * s;
  let bh = battleBoss.height * s;
  if (hitTimer > 0) {
    tint(255, 120, 120); // flashes red when hit
    hitTimer--;
  }
  image(battleBoss, width / 2 - bw / 2, 30, bw, bh);
  noTint();

  
  if (playerHitTimer > 0) {
    tint(255, 120, 120);
    playerHitTimer--;
  }
  if (hero === 'prince') {
    let heroSprite = (weapon === 'sword') ? princeSwordBack : princeSpearBack;
    drawSprite(heroSprite, width / 2 + 40, 700, 170);
  } else {
    drawSprite(princessBack, width / 2 - 40, 700, 170);
    let petSprite = (companion === 'fox') ? foxBack : owlBack;
    drawSprite(petSprite, width / 2 + 130, 700, 125);
  }
  noTint();

  
  if (attackPlaying) {
    if (attacker === 'player') {
      drawAttack(width / 2, 30 + bh / 2);
    } else {
      drawAttack(width / 2, 700 - 85);
    }
  }
  if (sliderActive) {
    drawSliderBar();
  }

  //text
  push();
  textFont('monospace');
  textSize(32);
  textLeading(34);
  fill(255);
  textAlign(LEFT, TOP);
  text('HP: ' + bossHP, width - 190, 30);
  text('HP: ' + playerHP, width - 190, 650);
  text("'space'\nto\nattack!", 40, 590);
  pop();
}
function mousePressed() {
  startMusic();
}
// Simple key mapping to options. 
function keyPressed() {
startMusic();
  if (inBattle) {
    if (key == ' ' && !attackPlaying) {
      if (!sliderActive) {
        sliderActive = true;
        sliderX = 0;
        // difficulty mechanic 
        if (bossHP == 3) sliderSpeed = 8;  // normal
        if (bossHP == 2) sliderSpeed = 16; // faster
        if (bossHP == 1) sliderSpeed = 32; // fastest
      } else {
        sliderActive = false;
        if (sliderInGreen()) {
          attacker = 'player'; 
        } else {
          attacker = 'boss'; 
        }
        
        attackGif.reset();
        lastGifFrame = 0;
        attackDraws = 0;
        attackPlaying = true;
      }
    }
    if (key == 'r') {
      resetGame();
    }
    return;
  }

  if (current === beginning) {
    if (key == 'a') hero = 'prince';
    if (key == 'b') hero = 'princess';
  }
  if (current === prince) {
    if (key == 'a') weapon = 'sword';
    if (key == 'b') weapon = 'spear';
  }
  if (current === princess) {
    if (key == 'a') companion = 'fox';
    if (key == 'b') companion = 'owl';
  }

  if (key == 'a' && getBossSprite(current) != null) {
    startBattle();
    return;
  }

  if (key == 'a') {
    if (current.target1 != null) { // Make sure a valid option exists.
      current = current.target1;   // Advance to next story section
    }
  }
  if (key == 'b') {
    if (current.target2 != null) { // Make sure a valid option exists
      current = current.target2;   // Advance to next story section
    }
  }
  if(key == 'r'){
    resetGame();
  }
}

class StorySection {
  //Construct the object with necessary section info
  constructor(_text, _option1, _target1, _option2, _target2) {
    this.text = _text;
    this.option1 = _option1;
    this.target1 = _target1;
    this.option2 = _option2;
    this.target2 = _target2;
  }
}


//// STORY ////
function createStory() {

   surrender = new StorySection(
    "You Die.", //Descrption for scene
    "The End! *Click r to Restart", //Text for option 1
    null, //For end sections, there is no target
    "The End! *Click r to Restart", //Text for option 1
    null //For end sections, there is no target
  )
  attack = new StorySection(
    "You Defeat the Enemy and Make it Through Safely!", //Descrption for scene
    "The End! *Click r to Restart", //Text for option 1
    null, //For end sections, there is no target
    "The End! *Click r to Restart", //Text for option 1
    null //For end sections, there is no target
  )
  ritual = new StorySection(
    "You Encounter 'The Forest Scourge'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //For end sections, there is no target
    "(b) Surrender", //Text for option 1
    surrender //For end sections, there is no target
  )
   serene = new StorySection(
    "You Encounter 'The Gigantes'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //Object target for option 1
    "(b) Surrender", //Text for option 2
    surrender //Object target for option 2
  )
  mirror = new StorySection(
    "You Encounter 'The Odd Reflection'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //Object target for option 1
    "(b) Surrender", //Text for option 2
    surrender //Object target for option 2
  )
   erratic = new StorySection(
    "You Encounter 'The Dire Crow'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //For end sections, there is no target
    "(b) Surrender", //Text for option 1
    surrender //For end sections, there is no target
  )
  desert = new StorySection(
    "You Encounter 'The Desert Spirit'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //Object target for option 1
    "(b) Surrender", //Text for option 2
    surrender //Object target for option 2
  )
  quicksand = new StorySection(
    "You Encounter 'The Sand Eater'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //For end sections, there is no target
    "(b) Surrender", //Text for option 1
    surrender //For end sections, there is no target
  )
  odd = new StorySection(
    "You Encounter 'The Eternean'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //For end sections, there is no target
    "(b) Surrender", //Text for option 1
    surrender //For end sections, there is no target
  )
  crystal = new StorySection(
    "You Encounter 'The Diavol'. Ready Your Weapon!", //Descrption for scene
    "(a) Attack", //Text for option 1
    attack, //Object target for option 1
    "(b) Surrender", //Text for option 2
    surrender //Object target for option 2
  )
  owl = new StorySection(
    "You Arrive at a Fork in the Road. Choose Your Path!", //Descrption for scene
    "(a) Serene Sylvan", //Text for option 1
    serene, //For end sections, there is no target
    "(b) Ritual Grounds", //Text for option 1
    ritual //For end sections, there is no target
  )
  fox = new StorySection(
    "You Arrive at a Fork in the Road. Choose Your Path!", //Descrption for scene
    "(a) Erratic Wildwood", //Text for option 1
    erratic, //For end sections, there is no target
    "(b) Mirror Grotto", //Text for option 1
    mirror //For end sections, there is no target
  )
  
  scorpion = new StorySection(
    "You Arrive at a Fork in the Road. Choose Your Path!", //Descrption for scene
    "(a) Quicksand Valley", //Text for option 1
    quicksand, //For end sections, there is no target
    "(b) Desert Ruins", //Text for option 1
    desert //For end sections, there is no target
  )
  

  mirage = new StorySection(
    "You Arrive at a Fork in the Road. Choose Your Path!", //Descrption for scene
    "(a) Crystal Spires", //Text for option 1
    crystal, //For end sections, there is no target
    "(b) Odd Grotto", //Text for option 1
    odd //For end sections, there is no target
  )

  prince = new StorySection(
    "Pick Your Weapon!", //Descrption for scene
    "(a) Mirage Sword", //Text for option 1
    mirage, //Object target for option 1
    "(b) Scorpion Spear", //Text for option 1
    scorpion //Object target for option 2
  )

  princess = new StorySection(
    "Pick Your Companion!", //Description for scene
    "(a) Bramble Fox", //Text for option 1
    fox, //Object target for option 1
    "(b) Shadow Owl", //Text for option 1
    owl //Object target for option 2b
  )

  beginning = new StorySection(
    "Pick Your Hero. (Hover Over Options to Use 'Foresight')", //Descrption for scene
    "(a) Desert Prince", //Text for option 1
    prince, //Object target for option 1
    "(b) Forest Princess", //Text for option 1
    princess //Object target for option 2
  )

}