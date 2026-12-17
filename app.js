let boxes = document.body.querySelectorAll(".box");
let reset = document.body.querySelector(".reset");
let new_btn = document.body.querySelector(".new-btn");
let msg_container = document.body.querySelector(".msg-container");
let message = document.body.querySelector("#message");

let turn0 = true;
console.log("jsb");
const winpattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked ");
    if (turn0 == true) {
      box.innerText = 0;
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkwinner();
  });
});
const disablebox=()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enablebox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showwinner = (winner) => {
  message.innerText = `Congratulations winner is ${winner}`;
  msg_container.classList.remove("hide");
  disablebox();
};
const checkwinner = () => {
  for (let pattern of winpattern) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    console.log("hellow");
    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        console.log("hurray ! you won ", pos1val);
        showwinner(pos1val);
      }
    }
  }
};

const resetGame = () => {
    turn0=true;
    enablebox();
    msg_container.classList.add("hide");

};
new_btn.addEventListener("click" ,resetGame);
reset.addEventListener("click" ,resetGame);
