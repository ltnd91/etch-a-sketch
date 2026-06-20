// Get a reference to the HTML element with id="container"
// This will hold the drawing grid.
const container = document.getElementById("container");

// Remove all squares currently inside the container
// Used when creating a new grid size.
function deleteGrid(){
    // Continue looping while container still has children
    while (container.firstChild)
        // Remove the first child element
        container.removeChild(container.firstChild);
}

// Create a grid with gridNum rows and gridNum columns
function createGrid(gridNum){
    // Outer loop creates rows
    for(let i = 0; i < gridNum; i++){
        // Create a new div for the row
        const row_div = document.createElement("div");
        // Make row a flex container
        // This places its child squares horizontally
        row_div.style.display="flex";
        // Add row to main container
        container.appendChild(row_div);
        // Inner loop creates columns (squares)
        for(let i = 0; i < gridNum; i++){
            // Create square div
            const col_div = document.createElement("div");
            // Apply CSS class "square"
            col_div.className="square";
            // Add square to current row
            row_div.appendChild(col_div);
            //element opacity is different than class opacity
            //even though element inherit oppacity from square class
            //when i log element.style.opacity, it shows as undefined
            //therefore i have to set opacity here
            //so i can update opacity in response to events
            //since my function depends on previously defined opacity
            
            // Initial opacity is 0.1 (10%)
            // Must be set directly on element because
            // element.style.opacity only accesses inline styles.
            col_div.style.opacity = 0.1;
            console.log("pre_op " + col_div.style.opacity);
            // Draw when user clicks square
            col_div.addEventListener("mousedown",drawClick);
            // Draw when mouse enters square while dragging
            col_div.addEventListener("mouseenter",drawClickHover);
        }
    }
}   

// Called whenever mouse enters a square
function drawClickHover(event){
    if(isMouseDown) // Only draw if mouse button is currently held down
        drawClick(event); // Reuse normal drawing logic
}
// Main drawing function
function drawClick(event){
    changeColor(event); // Change square color
    changeOpacity(event); // Increase square opacity
}

function changeOpacity(event){
    // Display current opacity in console
    console.log("before " + event.target.style.opacity);
    // style.opacity is stored as a string
    // Convert to number before comparison
    if(parseFloat(event.target.style.opacity)<1)
        // Increase opacity by 0.1
        event.target.style.opacity = parseFloat(event.target.style.opacity) + 0.1;
    // Display new opacity
    console.log("after " + event.target.style.opacity);
}
/*change Opacity Example
Current opacity = 0.1
Click
0.1 + 0.1 = 0.2
Click again
0.2 + 0.1 = 0.3
Eventually it reaches:
1.0 = fully opaque */


function getRandomRgbColor() {
  // Generate a random integer between 0 and 255
  const r = Math.floor(Math.random() * 256); 
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  // Return the RGB color string
  return `rgb(${r}, ${g}, ${b})`;
}

function changeColor(event){
    // Set square background color to a random RGB color
    event.target.style.backgroundColor = getRandomRgbColor();
}

//google how to detect mouse down and was given AI code
//create this to only write when mouse is held down
//kinda buggy when experimenting with it

// Tracks whether left mouse button is currently being held down
let isMouseDown = false;

//Mouse Down Listener
document.addEventListener('mousedown', () => {
  isMouseDown = true; // Mouse button pressed
  console.log('Mouse button is down'); // Debug output
});
//Mouse Up Listener
document.addEventListener('mouseup', () => {
  isMouseDown = false; // Mouse button released
  console.log('Mouse button is up'); // Debug output
});

/* why are we tracking when user holds down mouse?
so can click and drag instead of click every square individually */

//add button on top of screen
const inputBtn = document.createElement("button");
inputBtn.style.opacity = 1; // Make button fully visible
inputBtn.textContent = "Reset button"; // Text shown on button
document.body.insertBefore(inputBtn,container); // Insert button before container

//get input with prompt and update grid dimension
inputBtn.addEventListener("click", (event)=>{
    // Ask user for grid size
    gridNum = parseInt(prompt("Enter Y. Grid dimension = Y x Y"));
    if (gridNum > 100) gridNum = 100; // Prevent grids larger than 100x100
    deleteGrid(); // Remove existing grid
    createGrid(gridNum); // Create new grid
});

/*exampe user input
User enters 32
deleteGrid()
↓
createGrid(32)
↓
32 × 32 grid appears
*/

/*Etch-a-Sketch drawing app: 
createGrid() builds the canvas, 
drawClick() handles drawing, 
changeColor() randomizes colors, 
and changeOpacity() gradually darkens squares as they are drawn over.
*/

/* Overall Program Flow
 Page loads
    ↓
User clicks Reset button
    ↓
Prompt asks for grid size
    ↓
createGrid(size)
    ↓
Rows and squares generated
    ↓
User clicks square
    ↓
changeColor()
changeOpacity()
    ↓
Square changes color

User holds mouse button
and drags
    ↓
mouseenter event fires
    ↓
drawClickHover()
    ↓
Squares are colored continuously
*/


