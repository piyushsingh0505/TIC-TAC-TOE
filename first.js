





let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetBtn");

turn0 = true;
const winingCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box clicked");
        if(turn0){
            box.innerText = "0";
            turn0 = false;

        }
        else{
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled= true;
        checkWin();

    });
});

const checkWin = () => {
    for (pattern of winingCombinations) {
        console.log(pattern[0], pattern[1], pattern[2]); 
        console.log(boxes[pattern[0]].innerText, boxes[pattern[1]].innerText, boxes[pattern[2]].innerText);
        if (boxes[pattern[0]].innerText !== "" && boxes[pattern[0]].innerText === boxes[pattern[1]].innerText && boxes[pattern[1]].innerText === boxes[pattern[2]].innerText) {
            alert(boxes[pattern[0]].innerText + " wins!");
            resetGame();

            break;
        } 

    }
};