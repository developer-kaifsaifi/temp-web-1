let userScore = 0;
let compScore = 0;

const userScoreBox = document.querySelector('#user-score');
const compScoreBox = document.querySelector('#comp-score');


const choices = document.querySelectorAll('.choice');

const genCompChoice = ()=>{
    const option = ['rock','paper','scissor'];
    const randIdx = Math.floor(Math.random()*3);
    return option[randIdx]
}

const drawGame = () => {
 console.log('your match is draw because of same move');
 result.innerText ="your match is draw because of same move";
 result.style.backgroundColor = "skyblue";
 result.style.color = "Black";
 
}

const result = document.querySelector(".play")

const showWinner = (userWin)=>{
    if(userWin){
        userScore++;
    userScoreBox.innerText = userScore;
console.log("You WIn!");
result.innerText = "You WIn!";
result.style.backgroundColor = "Green";
}

else{
    compScore++;
    compScoreBox.innerText = compScore;
    console.log("You Lose!");
    
    result.innerText = "You Lose!";
    result.style.backgroundColor = "Red";
}
  
}
const comp = document.querySelector('.comp')
const user = document.querySelector('.user')


const playGame = (userChoice)=>{
    console.log("User Choice =", userChoice );
    user.innerText = `User Choose ${userChoice}`;
    const compChoice = genCompChoice();
    console.log("Computer Choice =", compChoice);
    comp.innerText = `Computer Choose ${compChoice}`;

    if( userChoice === compChoice ){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice==="rock"){
           userWin = compChoice==="paper" ?  false : true;
        }
        else if(userChoice==="scissor"){
            userWin = compChoice==="paper" ? true : false;
        }
        else {
            userWin = compChoice==="scissor" ? false :true;
        }
        showWinner(userWin);
    }
    
        
}



choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
        }
    )

})

