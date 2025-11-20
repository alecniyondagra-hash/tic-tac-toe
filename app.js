
//group members : alec david & nicole
//22773/2023   & 22789/2023
//TIC TAC TOE GAME

//javascript codes

// Array elements represent the 3x3 board (9 cells)
let board = ['', '', '', '', '', '', '', '', ''];


let currentPlayer = 'X';//player x start first 


let gameActive = true;


// DOM ELEMENTs
// getting html elements which include (cell,status message and restart button)

const cells = document.querySelectorAll('.cell');

const statusDisplay = document.getElementById('status');

const resetButton = document.getElementById('resetBtn');


// what are the winning combinations (rows, columns, diagonals)
const winningConditions = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal (top-left to bottom-right)
    [2, 4, 6]  // Diagonal (top-right to bottom-left)
];


//  manage cell click 


function handleCellClick(event) {
    // 1st Get the clicked cell
    const clickedCell = event.target;
    
    // 2nd get the index of the clicked cell (0-8)
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    //3d Prevent moves on already filled cells
    if (board[clickedCellIndex] !== '' || !gameActive) {
        return; // Exit function if cell is filled or game is over
    }
    // Update the board with current player's move
    board[clickedCellIndex] = currentPlayer;
    // Display the player's mark (X or O) in the cell
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    clickedCell.disabled = true;

    // Check for winn or draw
    checkResult();
}


function checkResult() {
    let roundWon = false;

    // Check all winning conditions
    for (let i = 0; i < winningConditions.length; i++) {
        const condition = winningConditions[i];
        
        // Get the values at the three positions
        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        // Skip if any cell is empty
        if (a === '' || b === '' || c === '') {
            continue;
        }

        // Checking if the three cells have the same value
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    // Display winner message
    if (roundWon) {
        statusDisplay.innerHTML = `<p class="winner">Player ${currentPlayer} wins!</p>`;
        gameActive = false;
        disableAllCells();
        return;
    }

    // Check for draw (all cells filled, no winner)
    const roundDraw = !board.includes('');
    if (roundDraw) {
        statusDisplay.innerHTML = `<p class="draw">It's a Draw!</p>`;
        gameActive = false;
        return;
    }

    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.innerHTML = `<p>Current Turn: <span class="player-turn">${currentPlayer}</span></p>`;
}
//disablong cells when game ends
function disableAllCells() {
    cells.forEach(cell => {
        cell.disabled = true;
    });
}

//restart game function
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    
    gameActive = true;
    
    // Reset status;
    statusDisplay.innerHTML = `<p>Current Turn: <span class="player-turn">X</span></p>`;

    cells.forEach(cell => {
        cell.textContent = ''; // Clear the text
        cell.disabled = false; // Re-enable the cell
        cell.classList.remove('x', 'o'); // Remove styling classes
    });
}

// Adding click event to each cell
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

// Adding click event to restart button
resetButton.addEventListener('click', resetGame);