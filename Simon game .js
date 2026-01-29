let gameSeq = [];
let userSeq = [];
let btns = ["red", "blue", "green", "yellow"];

let started = false;
let level = 0;

let h2 = document.querySelector('h2');

document.addEventListener('keypress', function(){

    if (started === false){
        // console.log("game start");
        started = true;

        levelUp();
    }
});

function levelUp () {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    gameFlash(randbtn);

}


function gameFlash (btn){

    btn.classList.add('flash');

    setTimeout( function () {
        btn.classList.remove("flash")
    }, 200 );

}

function checkAns(indx){
    
    if (userSeq[indx] == gameSeq[indx]){
        if(userSeq.length == gameSeq.length)
            setTimeout(levelUp, 200);
    }
    else {
        h2.innerHTML = `GAME OVER! Your score was <b>${level}</b>  <br>Press the again any key to start the game`;

        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector('body').style.backgroundColor = "white";
        }, 150);
        reset ();
    } 
}

function pressBtn () {

    let btnPres = this;
    gameFlash(btnPres);
    
    userColor = btnPres.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor)
    
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");

for(allBtn of allBtns){

    allBtn.addEventListener('click', pressBtn);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}




