const container = document.querySelector("#main-container");

function createGrid(res) {
    for (let i=1;i<=res;i++) {
        for (let j=1;j<=res;j++) {
            let perc = 100/res;
            let name = "square-" + i + "x" + j
            const square = document.createElement("div");
            square.classList.add(name);
            square.style.width = perc + "%";
            square.style.aspectRatio = "1/1";
            square.style.backgroundColor = "#cd8b62";
            square.style.padding = "0";
            square.style.margin = "0";
            square.style.boxSizing = "border-box";
            square.addEventListener("mouseover", function() {
                square.style.backgroundColor = "#f7efd2";
            })
            square.addEventListener("mouseover", function() {
                square.style.backgroundColor = "#f7efd2";
            })
            container.appendChild(square);
        }   
    }
}

const adjGrid = document.querySelector(".adjust-grid");
adjGrid.addEventListener("click", () => {
    // Get user input
    let userInput = prompt("Enter grid size (max 100):");
    
    // Convert to number and validate
    let gridSize = parseInt(userInput);
    
    if (isNaN(gridSize) || gridSize < 1 || gridSize > 100) {
        alert("Please enter a number between 1 and 100");
        return; // Exit if invalid
    }
    
    // Clear existing grid
    container.innerHTML = "";
    
    // Create new grid
    createGrid(gridSize);
});
    


    