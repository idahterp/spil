window.addEventListener("load", start);

let mine_point;
let mine_liv;
let rndNum;

const ko_container = document.querySelector("#ko_container");
const ko = document.querySelector("#ko");
const alien_container = document.querySelector("#alien_container");
const alien = document.querySelector("#alien");

let minkolyd = document.querySelector("#kolyd");
let minalienlyd = document.querySelector("#alienlyd");
let minmusik = document.querySelector("#musik");
let minvinderlyd = document.querySelector("#vinderlyd");
let mintaberlyd = document.querySelector("#taberlyd")


function start(){
hideAllScreens();
document.querySelector("#start").classList.remove("hide");
document.querySelector("#play").addEventListener("click", startGame)
}

function startGame() {
    console.log("startGame");
    
    hideAllScreens();
    playMusik();

    document.querySelector("#mute_btn").classList.add("soundOn");
    document.querySelector("#mute_btn").addEventListener("click", mute);
    
    mine_point = 0;
    mine_liv = 3;
    
    document.querySelector("#point").textContent = mine_point;
    document.querySelector("#liv").textContent = mine_liv;

    document.querySelector("#heart1").classList.remove("hide");
    document.querySelector("#heart2").classList.remove("hide");
    document.querySelector("#heart3").classList.remove("hide");
    
    document.querySelector("#time_container").classList.add("timer");
    document.querySelector("#time_container").addEventListener("animationend", endGame);
    document.querySelector("#game_elements").classList.remove("hide")

    rndNum = generateRandomNumber(7);
    let rndFaldPos = "faldpos" + rndNum;
    ko_container.classList.add(rndFaldPos);
    
    rndNum = generateRandomNumber(7);
    rndFaldPos = "faldpos" + rndNum;
    ko_container1.classList.add(rndFaldPos);
    
    rndNum = generateRandomNumber(7);
    rndFaldPos = "faldpos" + rndNum;
    alien_container.classList.add(rndFaldPos);
    
    rndNum = generateRandomNumber(7);
    rndFaldPos = "faldpos" + rndNum;
    alien_container1.classList.add(rndFaldPos);
    
    rndNum = generateRandomNumber(3);
    let rndDelay = "delay" + rndNum;
    ko_container.classList.add(rndDelay);
    
    rndNum = generateRandomNumber(3);
    rndDelay = "delay" + rndNum;
    ko_container1.classList.add(rndDelay);
    
    rndNum = generateRandomNumber(3);
    rndDelay = "delay" + rndNum;
    alien_container.classList.add(rndDelay);
    rndNum = generateRandomNumber(3);
    rndDelay = "delay" + rndNum;
    alien_container1.classList.add(rndDelay);
    
    rndNum = generateRandomNumber(2);
    let rndSpeed = "speed" + rndNum;
    ko_container.classList.add(rndSpeed);
    
    rndNum = generateRandomNumber(2);
    rndSpeed = "speed" + rndNum;
    ko_container1.classList.add(rndSpeed);
    
    rndNum = generateRandomNumber(2);
    rndSpeed = "speed" + rndNum;
    alien_container.classList.add(rndSpeed);
    
    rndNum = generateRandomNumber(2);
    rndSpeed = "speed" + rndNum;
    alien_container1.classList.add(rndSpeed);
    
    ko_container.classList.add("fald");
    ko_container1.classList.add("fald");
    alien_container.classList.add("fald");
    alien_container1.classList.add("fald");
    
    
    ko_container.addEventListener("mousedown", clickKO);
    ko_container1.addEventListener("mousedown", clickKO);
    alien_container.addEventListener("mousedown", clickAlien);
    alien_container1.addEventListener("mousedown", clickAlien)
    
    ko_container.addEventListener("animationiteration", resetKo);
    ko_container1.addEventListener("animationiteration", resetKo);
    alien_container.addEventListener("animationiteration", resetAlien);
    alien_container1.addEventListener("animationiteration", resetAlien)
}

function clickKO() {
    console.log("clickKO");
    this.removeEventListener("mousedown", clickKO);
    this.classList.add("frys");
    this.firstElementChild.classList.add("forsvind");
    let my_heart = "#heart" + mine_liv;
    document.querySelector(my_heart).classList.add("hide");

    mine_liv = mine_liv - 1;
    document.querySelector("#liv").textContent = mine_liv;
    
    playKOlyd();
    

    if(mine_liv===0){

        endGame();
    }
    else{
        this.addEventListener("animationend", resetKo);

    }
}

function clickAlien() {
    console.log("clickAlien");
    this.removeEventListener("mousedown", clickAlien);
    this.classList.add("frys");
    this.firstElementChild.classList.add("zoom_out");
    mine_point = mine_point + 1;
    point.textContent = mine_point;
    playAlienlyd();
    this.addEventListener("animationend", resetAlien);
}

function resetKo (){
    console.log("resteKo")
    //fjerner alle classer fra carljohan container
    this.classList ="";
    //fjern alle classer fra carljohan spirite
    this.firstElementChild.classList ="";
    // ny random possition 
    rndNum = generateRandomNumber(7);
    let rndFaldPos = "faldpos" + rndNum;
    console.log(rndFaldPos);
    //giv en ny position
    this.classList.add(rndFaldPos);
    //force relow på carljohan container 
    this.offsetHeight;
    //put .flad på carljohan container
    this.classList.add("fald");
    
    this.addEventListener("mousedown", clickKO);
}

function resetAlien (){
    console.log("resteAlien")
    //fjerner alle classer fra carljohan container
    this.classList ="";
    //fjern alle classer fra carljohan spirite
    this.firstElementChild.classList ="";
    
    rndNum = generateRandomNumber(7);
    let rndFaldPos = "faldpos" + rndNum;
    console.log(rndFaldPos);
    //giv en ny position
    this.classList.add(rndFaldPos);
    //force relow på carljohan container 
    this.offsetHeight;
    //put .flad på carljohan container
    this.classList.add("fald");
    
    this.addEventListener("mousedown", clickAlien);
}

function endGame(){
    console.log("endGame");
    ko_container.classList ="";
    ko_container1.classList ="";
    alien_container.classList ="";
    alien_container1.classList ="";
    
    document.querySelector("#time_container").classList = "";
    document.querySelector("#time_container").removeEventListener("animationend", endGame);
    document.querySelector("#time_container").addEventListener("animationend", endGame);
    document.querySelector("#game_elements").classList.add("hide")

    if (mine_point < 10 || mine_liv === 0) {
        gameOver();
    } else {
        levelComplete();
    }
}

function gameOver(){
    console.log("gameOver");
    hideAllScreens();
    playTaberlyd();
    document.querySelector("#game_over").classList.remove("hide");
    document.querySelector("#spiligen_1").addEventListener("click",startGame);
}

function levelComplete(){
    console.log("levelComplete");
    hideAllScreens();
    playVinderlyd();
    document.querySelector("#level_complete").classList.remove("hide");
    document.querySelector("#spiligen_2").addEventListener("click", startGame);
}

function generateRandomNumber(antal){
   let number = Math.floor(Math.random() * antal) + 1;
   return number; 
  }

function hideAllScreens() {
  //skjuler alle skærme ved at tilføje klassen hide
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#liv").classList.add("hide");
 
}

let lydPaa = true; 

function playKOlyd() {
    console.log("playKOlyd");
    if(lydPaa === true){
    document.querySelector("#kolyd").currentTime = 0;
    document.querySelector("#kolyd").play();}
  }

function playAlienlyd() {
    console.log("playAlienlyd");
    if(lydPaa === true){
    document.querySelector("#alienlyd").currentTime = 0;
    document.querySelector("#alienlyd").play();}
  }  

function playMusik() {
    console.log("playMusik");
    if(lydPaa === true){
    document.querySelector("#musik").currentTime = 0;
    document.querySelector("#musik").play();
    document.querySelector("#musik").volume = 0.2;}
  }  

function playVinderlyd() {
    console.log("playVinderlyd");
    if(lydPaa === true){
    document.querySelector("#vinderlyd").currentTime = 0;
    document.querySelector("#vinderlyd").play();}
  }  

function playTaberlyd() {
    console.log("playTaberlyd");
    if(lydPaa === true){
    document.querySelector("#taberlyd").currentTime = 0;
    document.querySelector("#taberlyd").play();}
  } 

function mute() {
    console.log("mute");
    document.querySelector("#mute_btn").classList = "";

if(minmusik.paused === true) {
    console.log("lyd skal spille");
    document.querySelector("#mute_btn").classList.add("soundOn");
    minmusik.play();
    lydPaa = true;
} else {
    document.querySelector("#mute_btn").classList.add("soundOff");
    console.log("lyden skal stoppe");
    minmusik.pause();
    lydPaa = false;
}
}