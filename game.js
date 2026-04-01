let story = document.getElementById("story");
let choices = document.getElementById("choices");
let health = 3;
let inventory = [];

function updateStatus() {
  let status = `Health: ${health} | Inventory: ${inventory.join(", ") || "None"}`;
  document.getElementById("status").textContent = status;
}

function showMessage(text) {
  story.textContent = text;
  choices.innerHTML = "";
  updateStatus();
}

function showChoices(options) {
  choices.innerHTML = "";
  options.forEach(opt => {
    let btn = document.createElement("button");
    btn.textContent = opt.text;
    btn.onclick = opt.action;
    choices.appendChild(btn);
  });
}

function setCharacter(imagePath) {
  document.getElementById("character-img").src = imagePath;
}

// Start Game
function startGame() {
  health = 3;
  inventory = [];
  document.body.className = "forest";
  setCharacter("images/owl.png");
  showMessage("Byte the Owl says: 'Welcome Cyber Guardian! Beware of Phishling’s fake emails.'");
  showChoices([
    { text: "Open Envelope 1", action: phishingTrap },
    { text: "Open Envelope 2", action: passwordTheft },
    { text: "Open Envelope 3", action: safeEmail }
  ]);
}

// Level 1: Email Forest
function phishingTrap() {
  health--;
  setCharacter("images/slime.png");
  showMessage("Phishling screeches: 'Gotcha!' It was a phishing trap. You lose health.");
  nextLevel();
}

function passwordTheft() {
  health--;
  setCharacter("images/slime.png");
  showMessage("Phishling cackles: 'Your password is mine!' You lose health.");
  nextLevel();
}

function safeEmail() {
  inventory.push("Spam Shield");
  setCharacter("images/owl.png");
  showMessage("Byte the Owl hoots: 'Well done! You spotted the safe email.' You gain the Spam Shield.");
  nextLevel();
}

function nextLevel() {
  if (health <= 0) {
    showMessage("Game Over! You lost all health.");
    showChoices([{ text: "Play Again", action: startGame }]);
    return;
  }
  showChoices([{ text: "Continue to Password Caverns", action: passwordCaverns }]);
}

// Level 2: Password Caverns
function passwordCaverns() {
  document.body.className = "caverns";
  setCharacter("images/troll.png");
  showMessage("The Password Troll growls: 'Your weak passwords are mine! Prove your strength.'");
  let input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Enter password";
  choices.appendChild(input);

  let btn = document.createElement("button");
  btn.textContent = "Submit";
  btn.onclick = () => {
    let pw = input.value;
    if (pw.length >= 8 && /\d/.test(pw) && /\W/.test(pw)) {
      inventory.push("Lock of Strength");
      showMessage("The Troll grumbles: 'Fine... you win this time.' You gain the Lock of Strength.");
    } else {
      health--;
      showMessage("The Troll laughs: 'Pathetic password!' You lose health.");
    }
    showChoices([{ text: "Continue to Malware Swamp", action: malwareSwamp }]);
  };
  choices.appendChild(btn);
}

// Level 3: Malware Swamp
function malwareSwamp() {
  document.body.className = "swamp";
  setCharacter("images/slime.png");
  showMessage("Malware Slime bubbles: 'Choose a potion... if you dare.'");
  showChoices([
    { text: "Drink Red Potion", action: badPotion },
    { text: "Drink Blue Potion", action: goodPotion },
    { text: "Drink Green Potion", action: badPotion }
  ]);
}

function badPotion() {
  health--;
  showMessage("Malware Slime cackles: 'Corrupted!' You lose health.");
  socialEngineeringCity();
}

function goodPotion() {
  inventory.push("Firewall Staff");
  setCharacter("images/owl.png");
  showMessage("Firewall Knight appears: 'You chose wisely.' You gain the Firewall Staff.");
  socialEngineeringCity();
}

// Level 4: Social Engineering City
function socialEngineeringCity() {
  document.body.className = "city";
  setCharacter("images/fox.png");
  showMessage("Trickster Fox smiles slyly: 'Give me your password, I’ll help you.'");
  showChoices([
    { text: "Give them your password", action: badSocial },
    { text: "Refuse and report", action: goodSocial }
  ]);
}

function badSocial() {
  health--;
  showMessage("Trickster Fox laughs: 'Fooled you!' You lose health.");
  dataBackupTower();
}

function goodSocial() {
  inventory.push("Trust Detector");
  setCharacter("images/owl.png");
  showMessage("Byte the Owl nods: 'Smart choice!' You gain the Trust Detector.");
  dataBackupTower();
}

// Level 5: Data Backup Tower
function dataBackupTower() {
  document.body.className = "tower";
  setCharacter("images/fairy.png");
  showMessage("Data Fairy whispers: 'Do you want to back up your files?'");
  showChoices([
    { text: "Yes, back up files", action: goodBackup },
    { text: "No, skip backup", action: badBackup }
  ]);
}

function goodBackup() {
  inventory.push("Backup Crystal");
  showMessage("Data Fairy sparkles: 'Your files are safe.' You gain the Backup Crystal.");
  ransomwareDragon();
}

function badBackup() {
  health--;
  showMessage("The tower shakes: 'Your files are lost!' You lose health.");
  ransomwareDragon();
}

// Final Boss: Ransomware Dragon
function ransomwareDragon() {
  document.body.className = "dragon";
  setCharacter("images/dragon.png");
  if (health <= 0) {
    showMessage("Game Over! You lost all health.");
    showChoices([{ text: "Play Again", action: startGame }]);
    return;
  }
  showMessage("Ransomware Dragon roars: 'Pay me, or lose everything!'");
  showChoices([
    { text: "Pay the ransom", action: badEnding },
    { text: "Use your Firewall Staff", action: goodEnding },
    { text: "Restore from backup", action: goodEnding }
  ]);
}

function badEnding() {
  health = 0;
  showMessage("The Dragon sneers: 'Foolish human!' You paid but still lost everything. Game Over!");
  showChoices([{ text: "Play Again", action: startGame }]);
}

function goodEnding() {
  setCharacter("images/owl.png");
  showMessage("With your tools, you defeated the Ransomware Dragon and saved the Net. Victory!");
  showChoices([{ text: "Play Again", action: startGame }]);
}

// Start the adventure
startGame();
