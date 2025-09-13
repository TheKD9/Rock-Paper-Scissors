let userScore=0;
let computerScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#message");
const playerScore=document.querySelector("#player-score");
const compScore=document.querySelector("#computer-score");
const computerChoiceDisplay=document.querySelector("#computerChoice");
const userChoiceDisplay=document.querySelector("#userChoice");
const resetGame=document.querySelector("#resetgame");


const genComputerChoice=()=>{
    const options =["rock","paper","scissors"];
    const randomIdx= Math.floor(Math.random() * 3);
    return options[randomIdx];
}

const drawGame=()=>{
    msg.innerText="It's a draw!";
    msg.style.backgroundColor= "#081b31";
}

const showWinner=(userWin , userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        playerScore.innerText= userScore;
        msg.innerText="You win!";
        msg.style.backgroundColor="green";
    }   
    else{
        computerScore++;
        compScore.innerText= computerScore;
        msg.innerText="You lose!";
        msg.style.backgroundColor="red";
    }
}

const playGame=(userChoice)=>{
    const compChoice=genComputerChoice();
    computerChoiceDisplay.innerText = `Computer's choice: ${compChoice}`;

 
    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice === "rock"){
            userWin = compChoice ==="paper" ? false : true;
        }
        else if(userChoice === "paper"){
            userWin = compChoice ==="scissors" ? false : true;
        }
        else{
            userWin = compChoice ==="rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}


choices.forEach(choice => {
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice); 
        userChoiceDisplay.innerText = `You chose: ${userChoice}`;
    })
});

resetGame.addEventListener("click",()=>{
    userScore=0;
    computerScore=0;
    playerScore.innerText = userScore;
    compScore.innerText = computerScore;
    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#081b31";
    computerChoiceDisplay.innerText = "Computer's choice: ";
    userChoiceDisplay.innerText = "You chose: ";
    })