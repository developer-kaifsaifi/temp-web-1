
let boxes = document.querySelectorAll(".box")
let btn = document.querySelector(".reset")
let winnerText = document.querySelector("p");

let turnO = true;

const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        
        if(turnO){
            box.innerText="O"  ;
            turnO =false;
        }
        else{
            box.innerText="X";
            turnO = true
        }
        box.disabled = true
        checkWinner()
    })
});

function checkWinner(){
  for(let pattern of winPattern){
    let [a,b,c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if(val1 && val1 === val2 && val2 === val3){
      winnerText.innerText = `Winner: ${val1} `;
      disableAll();
      return;
    }
    if([...boxes].every(box => box.innerText !== "")){
    winnerText.innerText = "Match Draw";
  }
  }
}
function disableAll(){
  boxes.forEach(b => b.disabled = true);
}

btn.addEventListener("click", ()=>{
  boxes.forEach(box=>{
    box.innerText = "";
    box.disabled = false;
  });
  winnerText.innerText = "Winner";
  turnO = true;
});