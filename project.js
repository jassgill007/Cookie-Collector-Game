/*

"use strict"

//Name: Jaskaran Singh Gill
//ID:100381139

let ctx;
//main player cordinates
let xcord = 74;
let ycord = 68;
//enemy coordinates
let enemyRandomX;
let enemyRandomY;
//goal coordinates
let goalX;
let goalY;

let count = 0;
let key;
//walls random value
let randomWallsX=random();
let randomWall1Y = random2();
let randomWall2Y = random2();
let timer;
let enemyrandom = true;
//mine coordinates
let mineX;
let mineY;
//to store current enemy coordinates
let storeEnemyX;
let storeEnemyY;

//To turn on Advanced functions
let wallsRandom=true;
let enemyMove = true;


//setup function to draw everything and apply accordingly
function setup(){
	ctx = document.getElementById("canvas").getContext("2d");
    drawBoardMultiple(50,50);
    draw(xcord,ycord);
    stopOverLapping();
    drawMine(-100,-100);
    
    if(((storeEnemyY-ycord!=17 && (storeEnemyX-xcord!=1)))){
        move();
    }

    //to decrease score if enemy hits goal
    if(goalX-storeEnemyX==1 && storeEnemyY-goalY==9){
        goalX = random()+26;
        goalY = random()+26;
        count-=100;
    }
    enemyRandomX = random()+25;
    enemyRandomY = random()+35;
    goalX = random()+26;
    goalY = random()+26;
    enemy(enemyRandomX,enemyRandomY);
    goal(goalX,goalY);
    document.getElementById("fill").innerHTML = "Score:" + count;

    storeEnemyX = enemyRandomX;
    storeEnemyY = enemyRandomY;

    if(wallsRandom){
        createRandomWalls(randomWallsX,randomWall1Y);
        if(randomWallsX>=450){
            createRandomWalls(randomWallsX-100,randomWall2Y);
            }
            else{
                createRandomWalls(randomWallsX+100,randomWall2Y);
            }
    }
}  

//To draw one box and design the canvas
function drawBoard(x,y){
    ctx.beginPath();
    ctx.lineTo(0,0);
    ctx.lineTo(50,50);
    ctx.lineTo(550,50);
    ctx.lineTo(600,0);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.font=("40px Georgia");
    ctx.fillStyle="blue";
    ctx.fillText("It's Game Time!",170,40);                                                                                 ;
    

    ctx.beginPath();
    ctx.lineTo(0,0);
    ctx.lineTo(50,50);
    ctx.lineTo(50,550);
    ctx.lineTo(600,600);
    ctx.lineTo(0,600);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0,75,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25,125,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0,175,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25,225,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(0,275,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25,325,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0,375,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.stroke();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(25,425,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0,475,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25,525,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();


    ctx.beginPath();
    ctx.lineTo(0,600);
    ctx.lineTo(50,550);
    ctx.lineTo(550,550);
    ctx.lineTo(600,600);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.font=("40px Helvetica");
    ctx.fillStyle="blue";
    ctx.fillText("Let's Play",200,585);

    ctx.beginPath();
    ctx.lineTo(600,600);
    ctx.lineTo(550,550);
    ctx.lineTo(550,50);
    ctx.lineTo(600,0);
    ctx.lineTo(600,600);
    ctx.fillStyle="blue";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600,75,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575,125,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600,175,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575,225,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600,275,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575,325,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600,375,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575,425,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600,475,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575,525,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x,y);
    ctx.lineTo(x+50,y);
    ctx.lineTo(x+50,y+50);
    ctx.lineTo(x,y+50);
    ctx.lineTo(x,y);    
    ctx.stroke();
}

//To draw multiple boxes and make the board
function drawBoardMultiple(){
    for(let x=50; x<550; x+=50){
        for(let y=50; y<550; y+=50){
            ctx.save();
            drawBoard(x,y);
            ctx.fillStyle="white";
            ctx.fill();
            ctx.strokeStyle="orange";
            ctx.stroke();
            ctx.restore();
        }
    }
}


//to draw main player 
function draw(x,y){
    ctx.save();
    ctx.beginPath();
    //head
    ctx.arc(x,y,10,0,2*Math.PI);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    //eyes
    ctx.beginPath();
    ctx.arc(x-3,y-2,2,0,2*Math.PI);
    ctx.fillStyle = "black";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x+3,y-2,2,0,2*Math.PI);
    ctx.fill();

    //smile
    ctx.beginPath();
    ctx.arc(x,y+4,4,0,Math.PI);
    ctx.stroke();

    //right ear
    ctx.beginPath();
    ctx.lineTo(x+10,y-2);
    ctx.lineTo(x+13,y-5);
    ctx.lineTo(x+13,y+5);
    ctx.lineTo(x+10,y+2);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    // left ear
    ctx.beginPath();
    ctx.lineTo(x-10,y-2);
    ctx.lineTo(x-13,y-5);
    ctx.lineTo(x-13,y+5);
    ctx.lineTo(x-10,y+2);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    //hairs
    ctx.beginPath();
    ctx.lineTo(x-6,y-10);
    ctx.lineTo(x-9,y-15);
    ctx.lineTo(x+9,y-15);
    ctx.lineTo(x+6,y-10);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.stroke();

    //body
    ctx.beginPath();
    ctx.moveTo(x,y+10);
    ctx.lineTo(x-11,y+10);
    ctx.lineTo(x-11,y+20);
    ctx.lineTo(x+11,y+20);
    ctx.lineTo(x+11,y+10);
    ctx.lineTo(x,y+10);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.stroke();


    //right arm
    ctx.beginPath();
    ctx.lineTo(x+10,y+12);
    ctx.lineTo(x+19,y+12);
    ctx.lineTo(x+19,y);
    ctx.lineTo(x+22,y);
    ctx.lineTo(x+22,y+15);
    ctx.lineTo(x+10,y+15);

    //left arm
    ctx.moveTo(x-10,y+12);
    ctx.lineTo(x-20,y+12);
    ctx.lineTo(x-20,y+24);
    ctx.lineTo(x-17,y+24);
    ctx.lineTo(x-17,y+15);
    ctx.lineTo(x-10,y+15);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    //left leg
    ctx.beginPath();
    ctx.lineTo(x-6,y+20);
    ctx.lineTo(x-6,y+30);
    ctx.lineTo(x-2,y+30);
    ctx.lineTo(x-2,y+20);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.stroke();

    //right leg
    ctx.beginPath();
    ctx.lineTo(x+6,y+20);
    ctx.lineTo(x+6,y+30);
    ctx.lineTo(x+2,y+30);
    ctx.lineTo(x+2,y+20);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}


//To create an enemy character which is a bomb here
function enemy(x,y){
    ctx.save();
    ctx.beginPath();
    ctx.arc(x,y,10,0,2*Math.PI);
    ctx.moveTo(x+2,y-10);
    ctx.lineTo(x+2,y-12);
    ctx.lineTo(x-2,y-12);
    ctx.lineTo(x-2,y-10);
    ctx.fillStyle="black";
    ctx.fill();

    ctx.beginPath()
    ctx.moveTo(x,y-12);
    ctx.lineTo(x,y-16);
    ctx.stroke();

    ctx.moveTo(x,y-20);
    ctx.arc(x,y-20,5,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x-7,y-18);
    ctx.lineTo(x-12,y-18);

    ctx.moveTo(x-7,y-23);
    ctx.lineTo(x-12,y-26);

    ctx.moveTo(x-4,y-26);
    ctx.lineTo(x-8,y-32);

    ctx.moveTo(x+7,y-18);
    ctx.lineTo(x+12,y-18);

    ctx.moveTo(x+7,y-23);
    ctx.lineTo(x+12,y-26);

    ctx.moveTo(x+4,y-26);
    ctx.lineTo(x+8,y-32);

    ctx.strokeStyle="red";
    ctx.stroke();
    ctx.restore();
} 

// To create goal element which is a cookie here
function goal(x,y){
    ctx.beginPath();
    ctx.arc(x,y,15,0,2*Math.PI);
    ctx.fillStyle="orange";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x-9,y-10);
    ctx.arc(x-9,y-10,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x+3,y-10);
    ctx.arc(x+3,y-10,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x+10,y);
    ctx.arc(x+10,y,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();


    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.arc(x,y,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x-12,y);
    ctx.arc(x-12,y,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x-6,y+10);
    ctx.arc(x-6,y+10,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x+5,y+10);
    ctx.arc(x+5,y+10,3,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();
    ctx.stroke();
}

function drawMine(x,y){
    ctx.beginPath();
    ctx.arc(x,y+10,20,0,2*Math.PI);
    ctx.fillStyle="red";
    ctx.fill();
    ctx.stroke();
}


//function to add movements to player using left,right,up and down buttons.
function keyPress(e){
    ctx.clearRect(0,0,600,600);
    drawBoardMultiple();
    stopOverLapping();
    drawMine(-100,-100);

    while(enemyRandomX == goalX && enemyRandomY == goalY){
         goalX = random()+26;
         goalY = random()+26;
     }

    if(storeEnemyX!=undefined &&
    storeEnemyY!=undefined){
    if(e.key == "ArrowRight"){
        xcord+=50;
    }
    else if(e.key == "ArrowLeft"){
        xcord-=50;
    }
    else if(e.key == "ArrowUp"){
        ycord-=50;
    }
    else if(e.key == "ArrowDown"){
        ycord+=50;
    }
    if(xcord>518){
        xcord=524;
    }
    if(xcord<72){
        xcord=74;
    }
    if(ycord>518){
        ycord=518;
    }
    if(ycord<68){
        ycord=68;
    }
}

// Make two walls with difference of 100x
    if(wallsRandom){
        createRandomWalls(randomWallsX,randomWall1Y);
        if(randomWallsX>=450){
            createRandomWalls(randomWallsX-100,randomWall2Y);
        }
        else{
            createRandomWalls(randomWallsX+100,randomWall2Y);
        }
    }

    // To Increase count if player hit the Goal
    if(goalX-xcord==2 && goalY-ycord==8 && (!(((goalX-randomWallsX==26) 
        || goalX-randomWallsX==126)&& (goalY-randomWall1Y==26 || 
                goalY-randomWall1Y==76 || goalY-randomWall1Y==126 
                    || goalY-randomWall1Y==176 || goalY-randomWall1Y==226)))){
                        goalX=random()+26;
                        goalY=random()+26;
                        count+=50;
                        document.getElementById("fill").innerHTML = "Score:" + count;
    }
    //To Block Player from entering the walls
    if(((xcord-randomWallsX==24)&& (ycord-randomWall1Y==18 || ycord-randomWall1Y==68 || 
        ycord-randomWall1Y==118 || ycord-randomWall1Y==168 || ycord-randomWall1Y==218)) 
            || ((xcord-randomWallsX==124 || xcord-randomWallsX==124 ||xcord-randomWallsX==76) 
                && ((ycord-randomWall2Y==18 || ycord-randomWall2Y==68 || ycord-randomWall2Y==118
                    || ycord-randomWall2Y==168 || ycord-randomWall2Y==218)))){

        if(e.key=="ArrowRight"){
            xcord-=50;
        }
        else if(e.key=="ArrowLeft"){
            xcord+=50;
        }
        else if(e.key=="ArrowDown"){
            ycord-=50;
        }
        else if(e.key=="ArrowUp"){
            ycord+=50;
        }
    }

    if((storeEnemyY-ycord==17 || storeEnemyY-ycord==32) && (storeEnemyX-xcord==1)){
        storeEnemyX=undefined;
        storeEnemyY=undefined;
        ctx.beginPath();
        ctx.font="100px Georgia";
        ctx.fillStyle = "red";
        ctx.fillText("Game Over!!",10,300);
    }
    key = e.key;
    if(key==" "){
        mineX = xcord;
        mineY = ycord;
    }
    drawMine(mineX,mineY);
    
    if(goalX-storeEnemyX==1 && storeEnemyY-goalY==9){
        count-=100;
    }
    if((enemyRandomY-mineY==17 || enemyRandomY-mineY==32) && (enemyRandomX-mineX==1)){
        enemyRandomX = random()+25;
        enemyRandomY = random() + 35;
        count-=100;
    }
    draw(xcord,ycord);
    goal(goalX,goalY);
}

function enemyMovement(){
    ctx.clearRect(0,0,600,600);
    drawBoardMultiple();
    draw(xcord,ycord);
    goal(goalX,goalY);
    let getNum = Math.floor(Math.random()*7);
    
    if(getNum == 0){
        storeEnemyX+=50;
    }
    else if(getNum == 1){
        storeEnemyY+=50;
    }

    else if(getNum == 2){
        storeEnemyX -= 50;
    }

    else if(getNum== 3){
        storeEnemyY-=50;
    }

    else if(getNum == 4){
        storeEnemyX+=50;
    }
    else if(getNum == 5){
        storeEnemyY+=50;
    }

    else if(getNum == 6){
        storeEnemyX -= 50;
    }

    else if(getNum== 7){
        storeEnemyY-=50;
    }

    if(storeEnemyX<75){
        storeEnemyX=75;
        storeEnemyX+=50;
        
    }
    if(storeEnemyY<85){
        storeEnemyY=85;
        storeEnemyY+=50;
    }
    if(storeEnemyX>525){
    storeEnemyX =525;
    storeEnemyX-=50;
        
    }
    if(storeEnemyY>535){
        storeEnemyY=535;
        storeEnemyY-=50;
    }

    if((((storeEnemyX-randomWallsX==25) || storeEnemyX-randomWallsX==125)&& 
        (storeEnemyY-randomWall1Y==35 || storeEnemyY-randomWall1Y==85 || 
            storeEnemyY-randomWall1Y==135 || storeEnemyY-randomWall1Y==185 
                || storeEnemyY-randomWall1Y==235))){
                    storeEnemyY+=50;
                    storeEnemyX+=50;
    }

    if(storeEnemyX-xcord == 1 && ycord-storeEnemyY==17){
        y+=50;
    }

    if(wallsRandom){
        createRandomWalls(randomWallsX,randomWall1Y);
        if(randomWallsX>=450){
            createRandomWalls(randomWallsX-100,randomWall2Y);
        }
        else{
            createRandomWalls(randomWallsX+100,randomWall2Y);
        }
    }

    if(key==" "){
        mineX = xcord;
        mineY = ycord;
    }
    enemy(storeEnemyX,storeEnemyY);
}

function move(){
    if(enemyMove){
    timer = setInterval(enemyMovement,1000);
    }
}

function reset(){
    ctx.clearRect(0,0,600,600);
    drawBoardMultiple(50,50);
    
    xcord=74;
    ycord=68;
    enemyRandomX  = random()+25;
    enemyRandomY = random()+35;
    goalX = random()+26;
    goalY = random()+26;
    count=0;
    document.getElementById("fill").innerHTML = "Score:" + count;
    draw(xcord,ycord);  
    goal(goalX,goalY);

    if((wallsRandom)){
        randomWallsX=random();
        randomWall2Y = random2();
        createRandomWalls(randomWallsX,randomWall1Y);
        if(randomWallsX>=450){
        createRandomWalls(randomWallsX-100,randomWall2Y);
        }
        else{
            createRandomWalls(randomWallsX+100,randomWall2Y);
        }
    }
    console.log("wallsx: " + randomWallsX + "  wallsy1: " + randomWall1Y);
    console.log("wall2y: " + randomWall2Y);
    stopOverLapping();
}

function stopOverLapping(){
    //To Stop enemy and goal from spawning at the same location
    if(goalX-enemyRandomX==1 && enemyRandomY-goalY==9){
        enemyRandomX=random()+25;
            enemyRandomY=random()+35;
                goalX=random()+26;
                goalY=random()+26;
    } 

    // To Stop goal from entering the walls
    if((((goalX-randomWallsX==26) || goalX-randomWallsX==126)&& 
        (goalY-randomWall1Y==26 || goalY-randomWall1Y==76 || 
            goalY-randomWall1Y==126 || goalY-randomWall1Y==176 
                || goalY-randomWall1Y==226))){
                    goalX=random()+26;
                    goalY=random()+26;
                    }

    // To stop enemy from entering the walls
    if((((enemyRandomX-randomWallsX==25) || enemyRandomX-randomWallsX==125)&& 
        (enemyRandomY-randomWall1Y==35 || enemyRandomY-randomWall1Y==85 || 
            enemyRandomY-randomWall1Y==135 || enemyRandomY-randomWall1Y==185 
                || enemyRandomY-randomWall1Y==235))){
                    enemyRandomX=random()+25;
                    enemyRandomY=random()+35;
                }
}

function random(){
    let result;
    let array =[100,150,200,250,300,350,400];
    let randomValue = Math.floor(Math.random()*7);
    for(let i=0; i<array.length; i++){
        result = array[randomValue];
    }
    return result;
}

//Advanced Functionality

function walls(x,y){
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x,y+50);
    ctx.lineTo(x+50,y+50);
    ctx.lineTo(x+50,y);
    ctx.lineTo(x,y);
    ctx.fillStyle="black";
    ctx.fill();
    ctx.strokeStyle="orange";
    ctx.stroke();
    ctx.restore();
}

function createRandomWalls(x,y){
    if(y<100){
        y+=50;
    }
    for(let i=0; i<5; i++){
        walls(x,y);
        y+=50;
    }
}

// random function for walls for y axis 
function random2(){
    let array = [100,150,200,250];
    for(let i=0; i<array.length; i++){
        let randomVal = Math.floor(Math.random()*3);
        return array[randomVal];
    }
}

*/

"use strict";

// ====== GRID / BOARD CONSTANTS ======

const CELL_SIZE = 50;
const BOARD_LEFT = 50;
const BOARD_TOP = 50;
const BOARD_COLS = 10;
const BOARD_ROWS = 10;

// ====== CANVAS & GAME STATE ======

let ctx;

// Constructors (Advanced: Objects)
function GameObject(col, row) {
    this.col = col;
    this.row = row;
}

function Player(col, row) {
    GameObject.call(this, col, row);
    // power-up effect: double score for a short time
    this.powerUpActive = false;
    this.powerUpExpiresAt = 0;
}
Player.prototype = Object.create(GameObject.prototype);
Player.prototype.constructor = Player;

function Enemy(col, row) {
    GameObject.call(this, col, row);
}
Enemy.prototype = Object.create(GameObject.prototype);
Enemy.prototype.constructor = Enemy;

function Goal(col, row) {
    GameObject.call(this, col, row);
}
Goal.prototype = Object.create(GameObject.prototype);
Goal.prototype.constructor = Goal;

function Mine(col, row, active) {
    GameObject.call(this, col, row);
    this.active = !!active;
}
Mine.prototype = Object.create(GameObject.prototype);
Mine.prototype.constructor = Mine;

function PowerUp(col, row, active) {
    GameObject.call(this, col, row);
    this.active = !!active;
}
PowerUp.prototype = Object.create(GameObject.prototype);
PowerUp.prototype.constructor = PowerUp;

// Global objects
let player;
let enemies = [];     // Advanced: multiple enemies
let goal;
let mine;
let powerUp = null;   // Advanced: power-up

let wallList = [];

let score = 0;
let gameOver = false;

// Advanced options toggled from HTML
let wallsRandom = true;
let enemyMove = true;

let enemyTimer = null;

// ====== HELPER FUNCTIONS ======

function cellToPixelX(col) {
    return BOARD_LEFT + CELL_SIZE / 2 + col * CELL_SIZE;
}

function cellToPixelY(row) {
    return BOARD_TOP + CELL_SIZE / 2 + row * CELL_SIZE;
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isWall(col, row) {
    for (let i = 0; i < wallList.length; i++) {
        if (wallList[i].col === col && wallList[i].row === row) {
            return true;
        }
    }
    return false;
}

function isEnemyAt(col, row) {
    for (let i = 0; i < enemies.length; i++) {
        if (enemies[i].col === col && enemies[i].row === row) {
            return i; // return index
        }
    }
    return -1;
}

// whether a cell is occupied by anything
function cellOccupied(col, row, allowMine) {
    if (player && player.col === col && player.row === row) return true;
    if (goal && goal.col === col && goal.row === row) return true;
    if (isWall(col, row)) return true;
    if (isEnemyAt(col, row) !== -1) return true;
    if (!allowMine && mine && mine.active &&
        mine.col === col && mine.row === row) return true;
    if (powerUp && powerUp.active &&
        powerUp.col === col && powerUp.row === row) return true;
    return false;
}

function randomEmptyCell() {
    let col, row;
    do {
        col = randomInt(0, BOARD_COLS - 1);
        row = randomInt(0, BOARD_ROWS - 1);
    } while (cellOccupied(col, row, false));
    return { col, row };
}

function isPowerUpActive() {
    return player.powerUpActive && Date.now() < player.powerUpExpiresAt;
}

function applyScore(delta) {
    if (isPowerUpActive()) {
        score += delta * 2;
    } else {
        score += delta;
    }
}

// ====== SETUP & RESET ======

function setup() {
    ctx = document.getElementById("canvas").getContext("2d");
    initGameState();
    drawEverything();
}

function initGameState() {
    score = 0;
    gameOver = false;

    player = new Player(0, 0);

    mine = new Mine(0, 0, false);
    powerUp = null;

    wallList = [];
    if (wallsRandom) {
        createRandomWalls();
    }

    enemies = [];
    // start with 1 enemy
    enemies.push(new Enemy(...Object.values(randomEmptyCell())));

    goal = new Goal(...Object.values(randomEmptyCell()));

    // ensure enemy not on goal
    while (isEnemyAt(goal.col, goal.row) !== -1) {
        let cell = randomEmptyCell();
        goal = new Goal(cell.col, cell.row);
    }

    if (enemyTimer !== null) {
        clearInterval(enemyTimer);
        enemyTimer = null;
    }
    if (enemyMove) {
        enemyTimer = setInterval(enemyMovement, 1000);
    }

    updateScoreDisplay();
}

// called from HTML button
function reset() {
    if (enemyTimer !== null) {
        clearInterval(enemyTimer);
        enemyTimer = null;
    }
    initGameState();
    drawEverything();
}

// ====== WALLS (VERTICAL PAIRS) ======

function createRandomWalls() {
    wallList = [];

    let col1 = randomInt(1, BOARD_COLS - 3); // ensure room for +2
    let col2 = col1 + 2;

    let startRow1 = randomInt(1, BOARD_ROWS - 5);
    let startRow2 = randomInt(1, BOARD_ROWS - 5);

    for (let i = 0; i < 5; i++) {
        wallList.push({ col: col1, row: startRow1 + i });
        wallList.push({ col: col2, row: startRow2 + i });
    }
}

function drawWalls() {
    for (let i = 0; i < wallList.length; i++) {
        let w = wallList[i];
        let x = BOARD_LEFT + w.col * CELL_SIZE;
        let y = BOARD_TOP + w.row * CELL_SIZE;
        drawWallCell(x, y);
    }
}

// ====== DRAWING (BOARD, PLAYER, ENEMY, ETC.) ======

// Your original board drawing
function drawBoard(x, y) {
    ctx.beginPath();
    ctx.lineTo(0, 0);
    ctx.lineTo(50, 50);
    ctx.lineTo(550, 50);
    ctx.lineTo(600, 0);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.font = ("40px Georgia");
    ctx.fillStyle = "blue";
    ctx.fillText("It's Game Time!", 170, 40);

    ctx.beginPath();
    ctx.lineTo(0, 0);
    ctx.lineTo(50, 50);
    ctx.lineTo(50, 550);
    ctx.lineTo(600, 600);
    ctx.lineTo(0, 600);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 75, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25, 125, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 175, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25, 225, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 275, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25, 325, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 375, 20, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(25, 425, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 475, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(25, 525, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(0, 600);
    ctx.lineTo(50, 550);
    ctx.lineTo(550, 550);
    ctx.lineTo(600, 600);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.font = ("40px Helvetica");
    ctx.fillStyle = "blue";
    ctx.fillText("Let's Play", 200, 585);

    ctx.beginPath();
    ctx.lineTo(600, 600);
    ctx.lineTo(550, 550);
    ctx.lineTo(550, 50);
    ctx.lineTo(600, 0);
    ctx.lineTo(600, 600);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600, 75, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575, 125, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600, 175, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575, 225, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600, 275, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575, 325, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600, 375, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575, 425, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(600, 475, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(575, 525, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x, y);
    ctx.lineTo(x + 50, y);
    ctx.lineTo(x + 50, y + 50);
    ctx.lineTo(x, y + 50);
    ctx.lineTo(x, y);
    ctx.stroke();
}

function drawBoardMultiple() {
    for (let x = 50; x < 550; x += 50) {
        for (let y = 50; y < 550; y += 50) {
            ctx.save();
            drawBoard(x, y);
            ctx.fillStyle = "white";
            ctx.fill();
            ctx.strokeStyle = "orange";
            ctx.stroke();
            ctx.restore();
        }
    }
}

// Player drawing
function drawPlayer(x, y) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, 2 * Math.PI);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x - 3, y - 2, 2, 0, 2 * Math.PI);
    ctx.fillStyle = "black";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x + 3, y - 2, 2, 0, 2 * Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y + 4, 4, 0, Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x + 10, y - 2);
    ctx.lineTo(x + 13, y - 5);
    ctx.lineTo(x + 13, y + 5);
    ctx.lineTo(x + 10, y + 2);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x - 10, y - 2);
    ctx.lineTo(x - 13, y - 5);
    ctx.lineTo(x - 13, y + 5);
    ctx.lineTo(x - 10, y + 2);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x - 6, y - 10);
    ctx.lineTo(x - 9, y - 15);
    ctx.lineTo(x + 9, y - 15);
    ctx.lineTo(x + 6, y - 10);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x - 11, y + 10);
    ctx.lineTo(x - 11, y + 20);
    ctx.lineTo(x + 11, y + 20);
    ctx.lineTo(x + 11, y + 10);
    ctx.lineTo(x, y + 10);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x + 10, y + 12);
    ctx.lineTo(x + 19, y + 12);
    ctx.lineTo(x + 19, y);
    ctx.lineTo(x + 22, y);
    ctx.lineTo(x + 22, y + 15);
    ctx.lineTo(x + 10, y + 15);

    ctx.moveTo(x - 10, y + 12);
    ctx.lineTo(x - 20, y + 12);
    ctx.lineTo(x - 20, y + 24);
    ctx.lineTo(x - 17, y + 24);
    ctx.lineTo(x - 17, y + 15);
    ctx.lineTo(x - 10, y + 15);
    ctx.fillStyle = "#E8BEAC";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x - 6, y + 20);
    ctx.lineTo(x - 6, y + 30);
    ctx.lineTo(x - 2, y + 30);
    ctx.lineTo(x - 2, y + 20);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.lineTo(x + 6, y + 20);
    ctx.lineTo(x + 6, y + 30);
    ctx.lineTo(x + 2, y + 30);
    ctx.lineTo(x + 2, y + 20);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

// Enemy drawing (bomb)
function drawEnemy(x, y) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, 2 * Math.PI);
    ctx.moveTo(x + 2, y - 10);
    ctx.lineTo(x + 2, y - 12);
    ctx.lineTo(x - 2, y - 12);
    ctx.lineTo(x - 2, y - 10);
    ctx.fillStyle = "black";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x, y - 12);
    ctx.lineTo(x, y - 16);
    ctx.stroke();

    ctx.moveTo(x, y - 20);
    ctx.arc(x, y - 20, 5, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 7, y - 18);
    ctx.lineTo(x - 12, y - 18);

    ctx.moveTo(x - 7, y - 23);
    ctx.lineTo(x - 12, y - 26);

    ctx.moveTo(x - 4, y - 26);
    ctx.lineTo(x - 8, y - 32);

    ctx.moveTo(x + 7, y - 18);
    ctx.lineTo(x + 12, y - 18);

    ctx.moveTo(x + 7, y - 23);
    ctx.lineTo(x + 12, y - 26);

    ctx.moveTo(x + 4, y - 26);
    ctx.lineTo(x + 8, y - 32);

    ctx.strokeStyle = "red";
    ctx.stroke();
    ctx.restore();
}

// Goal drawing (cookie)
function drawGoal(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, 2 * Math.PI);
    ctx.fillStyle = "orange";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 9, y - 10);
    ctx.arc(x - 9, y - 10, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 3, y - 10);
    ctx.arc(x + 3, y - 10, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 10, y);
    ctx.arc(x + 10, y, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 12, y);
    ctx.arc(x - 12, y, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 6, y + 10);
    ctx.arc(x - 6, y + 10, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 5, y + 10);
    ctx.arc(x + 5, y + 10, 3, 0, 2 * Math.PI);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.stroke();
}

function drawMineCircle(x, y) {
    ctx.beginPath();
    ctx.arc(x, y + 10, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.stroke();
}

// Power-up: simple blue circle
function drawPowerUpCircle(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, 2 * Math.PI);
    ctx.fillStyle = "cyan";
    ctx.fill();
    ctx.stroke();
}

// Wall cell drawing
function drawWallCell(x, y) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + 50);
    ctx.lineTo(x + 50, y + 50);
    ctx.lineTo(x + 50, y);
    ctx.lineTo(x, y);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.strokeStyle = "orange";
    ctx.stroke();
    ctx.restore();
}

// Draw whole game
function drawEverything() {
    ctx.clearRect(0, 0, 600, 600);
    drawBoardMultiple();
    drawWalls();

    if (mine && mine.active) {
        let mx = cellToPixelX(mine.col);
        let my = cellToPixelY(mine.row) - 10;
        drawMineCircle(mx, my);
    }

    if (powerUp && powerUp.active) {
        let px = cellToPixelX(powerUp.col);
        let py = cellToPixelY(powerUp.row);
        drawPowerUpCircle(px, py);
    }

    if (goal) {
        let gx = cellToPixelX(goal.col);
        let gy = cellToPixelY(goal.row);
        drawGoal(gx, gy);
    }

    for (let i = 0; i < enemies.length; i++) {
        let ex = cellToPixelX(enemies[i].col);
        let ey = cellToPixelY(enemies[i].row);
        drawEnemy(ex, ey);
    }

    let plx = cellToPixelX(player.col);
    let ply = cellToPixelY(player.row);
    drawPlayer(plx, ply);

    if (gameOver) {
        ctx.beginPath();
        ctx.font = "80px Georgia";
        ctx.fillStyle = "red";
        ctx.fillText("Game Over!!", 40, 320);
    }

    updateScoreDisplay();
}

function updateScoreDisplay() {
    const el = document.getElementById("fill");
    if (el) {
        let text = "Score: " + score;
        if (isPowerUpActive()) {
            text += " (x2 power-up!)";
        }
        el.innerHTML = text;
    }
}

// ====== KEYBOARD & MOBILE INPUT ======

function keyPress(e) {
    if (gameOver) return;

    let key = e.key;
    let newCol = player.col;
    let newRow = player.row;

    if (key === "ArrowRight") newCol++;
    else if (key === "ArrowLeft") newCol--;
    else if (key === "ArrowUp") newRow--;
    else if (key === "ArrowDown") newRow++;
    else if (key === " ") {
        mine.active = true;
        mine.col = player.col;
        mine.row = player.row;
        drawEverything();
        return;
    } else {
        return;
    }

    if (newCol < 0 || newCol >= BOARD_COLS || newRow < 0 || newRow >= BOARD_ROWS) {
        // out of bounds
    } else if (isWall(newCol, newRow)) {
        // blocked by wall
    } else {
        player.col = newCol;
        player.row = newRow;
    }

    handlePlayerCollisions();
    drawEverything();
}

// Used by your mobile buttons in HTML
function mobileMove(dir) {
    if (dir === "space") {
        keyPress({ key: " " });
    } else {
        keyPress({ key: dir });
    }
}

// ====== COLLISIONS ======

function handlePlayerCollisions() {
    // Player vs enemy
    let enemyIndex = isEnemyAt(player.col, player.row);
    if (enemyIndex !== -1) {
        // The assignment says if enemy moves onto player the game is over.
        // For consistency, player stepping onto enemy is also game over.
        gameOver = true;
        stopEnemyTimer();
        return;
    }

    // Player vs goal
    if (goal && player.col === goal.col && player.row === goal.row) {
        applyScore(50);
        // move goal
        let newCell = randomEmptyCell();
        goal = new Goal(newCell.col, newCell.row);

        // Ramp difficulty: add another enemy
        enemies.push(new Enemy(...Object.values(randomEmptyCell())));

        // Maybe spawn power-up
        maybeSpawnPowerUp();
    }

    // Player vs power-up
    if (powerUp && powerUp.active &&
        player.col === powerUp.col && player.row === powerUp.row) {

        powerUp.active = false;
        player.powerUpActive = true;
        player.powerUpExpiresAt = Date.now() + 8000; // 8 seconds
    }
}

// ====== ENEMY MOVEMENT (ADVANCED: MULTIPLE ENEMIES) ======

function enemyMovement() {
    if (gameOver || !enemyMove) return;

    for (let i = enemies.length - 1; i >= 0; i--) {
        let enemy = enemies[i];

        // Pick random direction each time
        let dir = randomInt(0, 3); // 0=right,1=left,2=down,3=up
        let newCol = enemy.col;
        let newRow = enemy.row;

        if (dir === 0) newCol++;
        else if (dir === 1) newCol--;
        else if (dir === 2) newRow++;
        else newRow--;

        // Check bounds & walls
        if (newCol >= 0 && newCol < BOARD_COLS &&
            newRow >= 0 && newRow < BOARD_ROWS &&
            !isWall(newCol, newRow)) {

            enemy.col = newCol;
            enemy.row = newRow;
        }

        // After moving, handle interactions:

        // 1) Enemy moves onto player + mine: game over
        if (mine && mine.active &&
            enemy.col === mine.col && enemy.row === mine.row &&
            enemy.col === player.col && enemy.row === player.row) {

            gameOver = true;
            stopEnemyTimer();
            drawEverything();
            return;
        }

        // 2) Enemy moves onto player (no mine): game over
        if (enemy.col === player.col && enemy.row === player.row) {
            gameOver = true;
            stopEnemyTimer();
            drawEverything();
            return;
        }

        // 3) Enemy moves onto mine (no player): kill enemy and mine
        if (mine && mine.active &&
            enemy.col === mine.col && enemy.row === mine.row &&
            !(enemy.col === player.col && enemy.row === player.row)) {

            mine.active = false;
            enemies.splice(i, 1);
            applyScore(100);
            continue;
        }

        // 4) Enemy moves onto goal: goal disappears, player loses points
        if (goal && enemy.col === goal.col && enemy.row === goal.row) {
            goal = null;
            applyScore(-100);
            let cell = randomEmptyCell();
            goal = new Goal(cell.col, cell.row);

            // maybe spawn power-up again
            maybeSpawnPowerUp();
        }
    }

    drawEverything();
}

function stopEnemyTimer() {
    if (enemyTimer !== null) {
        clearInterval(enemyTimer);
        enemyTimer = null;
    }
}

// Keep function name move() to match your previous HTML if needed
function move() {
    stopEnemyTimer();
    if (enemyMove && !gameOver) {
        enemyTimer = setInterval(enemyMovement, 1000);
    }
}

// ====== POWER-UP SPAWN LOGIC ======

function maybeSpawnPowerUp() {
    // only one power-up at a time
    if (powerUp && powerUp.active) return;

    // 30% chance
    if (Math.random() < 0.3) {
        let cell = randomEmptyCell();
        powerUp = new PowerUp(cell.col, cell.row, true);
    }
}

// ====== TOGGLES FOR ADVANCED OPTIONS (USED BY CHECKBOXES) ======

function toggleWalls(on) {
    wallsRandom = on;
    reset(); // rebuild game state with/without walls
}

function toggleEnemyMove(on) {
    enemyMove = on;
    move();  // restart/stop enemy interval
}
