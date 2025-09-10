let boxes=document.querySelectorAll(".box");
let Resetbtn=document.querySelector("#Resetbtn");
let newGamebtn=document.querySelector("#newbtn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let c=0;



let turnO=true;


const winPatterns=[
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
];


const resetGame=()=>{
  turnO=true;
  c=0;
  enableBoxes();
  msgContainer.classList.add("hide");
}








boxes.forEach((box)=>{
  box.addEventListener("click",()=>{
    if(turnO){
      box.innerText="O";
      turnO=false;
    }
    else{
      box.innerText="X";
      turnO=true;
    }
   box.disabled=true; 
   c++;
   if(!checkWinner()){
     checkDraw();
   }
   
  });
});


const disableBoxes=()=>{
  for(let box of boxes){
    box.disabled=true;
  }
};


const enableBoxes=()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerText="";
  }
};




const showWinner=(winner)=>{
     msg.innerText=`Congratulations, Winner is ${winner}`;
     msgContainer.classList.remove("hide");
     disableBoxes();
     return true;
};

const showDraw = () => {
  msg.innerText = "It's a Draw!";
  msgContainer.classList.remove("hide");
  disableBoxes();
};







const checkWinner=()=>{
  for(let pattern of winPatterns){
    
      let pos1val=boxes[pattern[0]].innerText;
      let pos2val=boxes[pattern[1]].innerText;
      let pos3val=boxes[pattern[2]].innerText;


     

    
     if(pos1val!="" && pos2val!="" && pos3val!=""){
        if(pos1val===pos2val && pos2val===pos3val){
          return showWinner(pos1val);
        }
     }
    
  }
  return false;
};


const checkDraw = () => {
  if (c === 9) {
    showDraw();
  }
};




newGamebtn.addEventListener("click",resetGame);
Resetbtn.addEventListener("click",resetGame);