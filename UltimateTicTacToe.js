// Define the initial state of the game boards
var topLeft = create_inner3D_Squares();
var topMiddle = create_inner3D_Squares();
var topRight = create_inner3D_Squares();

var middleLeft = create_inner3D_Squares();
var middleMiddle = create_inner3D_Squares();
var middleRight = create_inner3D_Squares();

var bottomLeft = create_inner3D_Squares();
var bottomMiddle = create_inner3D_Squares();
var bottomRight = create_inner3D_Squares();

var boardOverall = create_inner3D_Squares();

// Function to create the inner 3D squares
function create_inner3D_Squares() {
  let array_3d = new Array(3).fill('');
  for (let i = 0; i < 3; i++) {
    array_3d[i] = new Array(3).fill('');
    for (let e = 0; e < 3; e++) {
      array_3d[i][e] = new Array(3).fill('');
    }
  }
  return array_3d;
}

// Function to check if all elements in an array are equal
const allEqual = arr => arr.every(v => v === arr[0]);

// Function to get the column from a 2D array
const arrayColumn = (arr, n) => arr.map(x => x[n]);

let completedBoards = []; // Initialize an array to track completed boards

// Function to check for a win in a specific board
function checkWin(boardName, dimension) {
  let board = window[boardName];
  let win = false;
  let check = '';

  // Check if the board has already been completed
  if (completedBoards.includes(boardName + dimension)) {
    return;
  }

  let index = dimension;

  // Check for diagonal win conditions
  if (
    (board[index][0][0] !== '' && board[index][0][0] === board[index][1][1] && board[index][0][0] === board[index][2][2]) ||
    (board[index][0][2] !== '' && board[index][0][2] === board[index][1][1] && board[index][0][2] === board[index][2][0])
  ) {
    win = true;
    check = 'diagonal';
  }

  // Check for row and column win conditions
  for (let e = 0; e < 3; e++) {
    if (
      allEqual(board[index][e]) &&
      board[index][e][0] !== '' // Additional condition to disregard empty strings
    ) {
      win = true;
      check = 'row';
    }

    if (
      allEqual(arrayColumn(board[index], e)) &&
      arrayColumn(board[index], e)[0] !== '' // Additional condition to disregard empty strings
    ) {
      check = 'column';
      win = true;
    }
  }

  if (win) {
    completedBoards.push(boardName + dimension);
    return true;
  } else {
    return false;
  }
}

// Function to check if all fields are checked and no one is the winner (very unlikely)
function allFieldsChecked() {
  let allBoardsFilled = false;

  // Check if any board has an empty field
  for (let i = 0; i < 3; i++) {
    for (let e = 0; e < 3; e++) {
      const boardName = getCorrespondingBoardName(i, e);

      if (window[boardName].flat(Infinity).every(cell => cell !== '')) {
        allBoardsFilled = false;
        break;
      }
    }
    if (!allBoardsFilled) {
      break;
    }
  }

  // Alert 'draw' if all boards are not empty
  if (allBoardsFilled) {
    alert('Draw');
  }
}

var player = 'x';

// Function to handle the logic when a cell is clicked
function checkThis(boardName, bigBoardId, cellId) {
  var win = false;
  var coordinates = cellId.split(' ');
  var row = parseInt(coordinates[0]);
  var column = parseInt(coordinates[1]);

  var dimension = document.getElementById(bigBoardId);
  var bigBoard = dimension.querySelector('[identifier=' + boardName + ']');
  var cell = bigBoard.querySelector("[identifier='" + cellId + "']");

  if (player === 'x') {
    window[boardName][Number(bigBoardId)][row][column] = player;
    cell.style.backgroundImage = "url('x.png')";
    cell.disabled = true;
    win = checkWin(boardName, bigBoardId);
  } else if (player === 'o') {
    window[boardName][Number(bigBoardId)][row][column] = player;
    cell.style.backgroundImage = "url('o.png')";
    cell.disabled = true;
    win = checkWin(boardName, bigBoardId);
  }
  boardsToPlay = sendTo(boardName, bigBoardId, row, column);
  canPlayIn(boardsToPlay);

  if (win) {
    updateBoardOverall(boardName, player, bigBoardId);
    tintSquare(boardName, player, bigBoardId);
    checkOverallWin(player);
  }
  player = playerChange(player);

  allFieldsChecked();
}

// Function to highlight the winning squares in a specific board
function tintSquare(boardName, player, dimension) {
  var dim = document.getElementById(dimension);
  var board = dim.querySelector("[identifier='" + boardName + "']");
  if (player === 'x') {
    board.style.backgroundColor = '#00195288';
  } else if (player === 'o') {
    board.style.backgroundColor = '#b62e30ab';
  }
}

// Helper function to change the player and update the HTML text
function playerChange(player) {
  if (player === 'x') {
    player = 'o';
  } else if (player === 'o') {
    player = 'x';
  }
  var msg = document.getElementsByClassName("playerMove")[0];
  msg.innerHTML = ('Player ' + player + "'s move");
  return player;
}

// Function to determine which boards can be played in based on the current move
function canPlayIn(sentBoards) {
  var avaliableDimensions = sentBoards[1];

  // Disable squares in every dimension and then enable only the sent boards
  iterateOver(document, true);

  if (sentBoards[1][1] != null) {
    var availableDimension1 = document.getElementById(avaliableDimensions[0]);
    var board1Dim1 = availableDimension1.querySelector("[identifier='" + sentBoards[0] + "']");

    var availableDimension2 = document.getElementById(avaliableDimensions[1]);
    var board1Dim2 = availableDimension2.querySelector("[identifier='" + sentBoards[0] + "']");

    iterateOver(board1Dim1, false);
    iterateOver(board1Dim2, false);
  } else if (sentBoards[1][0] != null) {
    var availableDimension1 = document.getElementById(avaliableDimensions[0]);
    var board1Dim1 = availableDimension1.querySelector("[identifier='" + sentBoards[0] + "']");

    iterateOver(board1Dim1, false);
  } else {
    iterateOver(document, false);
  }
}

// Helper function to iterate over each square
function iterateOver(element, state) {
  var squares = element.getElementsByClassName('cell');
  for (var i = 0; i < squares.length; i++) {
    var square = squares[i];
    square.disabled = state;
  }
}

// Function to determine the boards to send the next move
function sendTo(boardName, dimension, row, column) {
  let board = window[boardName];
  let dimensions = ['0', '1', '2'];
  let index = dimensions.indexOf(dimension);
  dimensions.splice(index, 1);

  for (let i = 0; i < 3; i++) {
    if (board[i].flat(Infinity).every(cell => cell === 'x' || cell === 'o')) {
      index = dimensions.indexOf(dimension);
      dimensions.splice(index, 1);
    }
  }
    let sentBoard = getCorrespondingBoardName(row, column);
    let result = [sentBoard, dimensions];
    return result;

}

// Helper function to get the corresponding board name based on row and column
function getCorrespondingBoardName(row, column) {
  const boardNames = [
    ['topLeft', 'topMiddle', 'topRight'],
    ['middleLeft', 'middleMiddle', 'middleRight'],
    ['bottomLeft', 'bottomMiddle', 'bottomRight']
  ];
  return boardNames[row][column];
}

// Function to update the overall board for checking overall wins
function updateBoardOverall(boardName, player, dimension) {
  const boardNames = [
    ['topLeft', 'topMiddle', 'topRight'],
    ['middleLeft', 'middleMiddle', 'middleRight'],
    ['bottomLeft', 'bottomMiddle', 'bottomRight']
  ];

  for (let i = 0; i < boardNames.length; i++) {
    for (let j = 0; j < boardNames[i].length; j++) {
      if (boardNames[i][j] === boardName) {
        let dim = Number(dimension);
        boardOverall[dim][i][j] = player;
      }
    }
  }
}

// Function to check for overall wins
function checkOverallWin(player) {
  let win = false;

  for (let index = 0; index < 3; index++) {
    if (
      (boardOverall[index][0][0] !== '' && boardOverall[index][0][0] === boardOverall[index][1][1] && boardOverall[index][0][0] === boardOverall[index][2][2]) ||
      (boardOverall[index][0][2] !== '' && boardOverall[index][0][2] === boardOverall[index][1][1] && boardOverall[index][0][2] === boardOverall[index][2][0])
    ) {
      win = true;
      check = '2D diagonal';
    }

    for (let e = 0; e < 3; e++) {
      if (
        allEqual(boardOverall[index][e]) &&
        boardOverall[index][e][0] !== '' // Additional condition to disregard empty strings
      ) {
        win = true;
        check = '2D row';
      }

      if (
        allEqual(arrayColumn(boardOverall[index], e)) &&
        arrayColumn(boardOverall[index], e)[0] !== '' // Additional condition to disregard empty strings
      ) {
        check = '2D column';
        win = true;
      }

      if (
        boardOverall[0][index][e] !== '' && boardOverall[0][index][e] === boardOverall[1][index][e] && boardOverall[0][index][e] === boardOverall[2][index][e]
      ) {
        check = '3D column';
        win = true; // Column win within dimension
      }

      if (
        (boardOverall[0][0][0] !== '' && boardOverall[0][0][0] === boardOverall[1][1][1] && boardOverall[0][0][0] === boardOverall[2][2][2]) ||
        (boardOverall[0][2][0] !== '' && boardOverall[0][2][0] === boardOverall[1][1][1] && boardOverall[0][2][0] === boardOverall[2][0][2])
      ) {
        check = '3D diagonal';
        win = true; // Diagonal wins in 3D
      }
    }
  }

  if (win) {
    let winScreen = document.getElementById('winner');
    winScreen.innerHTML = ('Game won by player: ' + player);
    document.getElementById("winScreen").style.display = "block";
    gameWon()
    return true;
  } else {
    return false;
  }
}

function gameWon() {
    for (var i = 0; i < clickListeners.length; i++) {
        var listener = clickListeners[i];
        var cell = document.getElementsByClassName('cell')[i];
        cell.removeEventListener('click', listener);
  }
}

  var clickListeners = []; // Array to store the click event listeners

  // Function to process elements with a specific class and attach click event listeners
  function processElementsWithClass(className) {
    var cells = document.getElementsByClassName(className);
    var clickedCells = [];
  
    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
  
      // Define the click event listener function
      var clickListener = function () {
        if (soundEffects) {
          playButtonSound();
        }
        var bigBoard = this.closest('.dimension');
        var smallboard = this.closest('.smallSquare');
        var boardId = smallboard.getAttribute('identifier');
        var bigBoardId = bigBoard.getAttribute('id');
        var cellId = this.getAttribute('identifier');
  
        let check = getComputedStyle(cell).getPropertyValue('background-image');
        if (check === 'none' && !clickedCells.includes(cellId + bigBoardId + boardId)) {
          // Call the function and pass the parameters
          checkThis(boardId, bigBoardId, cellId);
          clickedCells.push(cellId + bigBoardId + boardId); // Add the clicked cell to the array
        } else {
          return;
        }
      };
  
      // Attach the click event listener to the cell
      cell.addEventListener('click', clickListener);
      
      // Store the click event listener in the array
      clickListeners.push(clickListener);
    }
  }

// Overlay button functions
function pauseOn() {
  document.getElementById("pause").style.display = "block";
}

function pauseoff() {
  document.getElementById("pause").style.display = "none";
}
function winScreenOff() {
    document.getElementById("winScreen").style.display = "none";
  }
// Call the processElementsWithClass function and pass the desired class name
processElementsWithClass('cell');
