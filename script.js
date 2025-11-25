//grab reference to div container
const container = document.getElementById("container");

//delete grid when entering a new value
function deleteGrid(){
    while (container.firstChild)
        container.removeChild(container.firstChild);
}

function createGrid(gridNum){
    //create double for loop
    //outer loop create row div
    for(let i = 0; i < gridNum; i++){
        const row_div = document.createElement("div");
        //how to use flexbox to make div appear as grid?
        row_div.style.display="flex";
        container.appendChild(row_div);
        //inner loop add boxes to row
        for(let i = 0; i < gridNum; i++){
            const col_div = document.createElement("div");
            //how do i make a square div?
            //was able to find how by googling and get AI answer
            col_div.className="square";
            row_div.appendChild(col_div);
            //element opacity is different than class opacity
            //even though element inherit oppacity from square class
            //when i log element.style.opacity, it shows as undefined
            //therefore i have to set opacity here
            //so i can update opacity in response to events
            //since my function depends on previously defined opacity
            col_div.style.opacity = 0.1;
            console.log("pre_op " + col_div.style.opacity);
            //change square on click
            col_div.addEventListener("mousedown",drawClick);
            //change square on mouse down + mouse enter
            col_div.addEventListener("mouseenter",drawClickHover);
        }
    }
}   

function drawClickHover(event){
    if(isMouseDown)
        drawClick(event);
}

function drawClick(event){
    changeColor(event);
    changeOpacity(event);
}

function changeOpacity(event){
    console.log("before " + event.target.style.opacity);
    //opacity is a number string so have to parse as a float
    if(parseFloat(event.target.style.opacity)<1)
        event.target.style.opacity = parseFloat(event.target.style.opacity) + 0.1;
    console.log("after " + event.target.style.opacity);
}

function getRandomRgbColor() {
  // Generate a random integer between 0 and 255
  const r = Math.floor(Math.random() * 256); 
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  // Return the RGB color string
  return `rgb(${r}, ${g}, ${b})`;
}

function changeColor(event){
    event.target.style.backgroundColor = getRandomRgbColor();
}

//google how to detect mouse down and was given AI code
//create this to only write when mouse is held down
//kinda buggy when experimenting with it
let isMouseDown = false;

document.addEventListener('mousedown', () => {
  isMouseDown = true;
  console.log('Mouse button is down');
});

document.addEventListener('mouseup', () => {
  isMouseDown = false;
  console.log('Mouse button is up');
});

//add button on top of screen
const inputBtn = document.createElement("button");
inputBtn.style.opacity = 1;
inputBtn.textContent = "Reset button";
document.body.insertBefore(inputBtn,container);

//get input with prompt and update grid dimension
inputBtn.addEventListener("click", (event)=>{
    gridNum = parseInt(prompt("Enter Y. Grid dimension = Y x Y"));
    if (gridNum > 100) gridNum = 100;
    deleteGrid();
    createGrid(gridNum);
});