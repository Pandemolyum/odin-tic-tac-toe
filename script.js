function createBoard() {
    let board = [-1, -1, -1,
                 -1, -1, -1,
                 -1, -1, -1];
    
    const getBoard = () => board;
    const setBoard = (position) => {
        if (board[position] === -1) {
            board[position] = gameController.getActivePlayer();
            gameController.onMarkPlaced(board);
            displayController.displayBoard(board);
        }
    };
    const resetBoard = () => {board = [-1, -1, -1,
                                       -1, -1, -1,
                                       -1, -1, -1]};
    return {getBoard, setBoard, resetBoard};
};


function createPlayer() {
    let playerName = "Player";
    let playerScore = 0;

    const getPlayerName = () => playerName;
    const getPlayerScore = () => playerScore;
    const setPlayerName = (name) => playerName = name;
    const incPlayerScore = () => playerScore++;
    const resetPlayerScore = () => playerScore = 0;

    return {getPlayerName, getPlayerScore, setPlayerName, incPlayerScore, resetPlayerScore};
}


function createGameController() {
    let activePlayer = false;

    const getActivePlayer = () => activePlayer;
    const setActivePlayer = (bool) => activePlayer = bool;

    function onMarkPlaced(newBoard) {
        if (isGameOver(newBoard) === -1) {
            displayController.displayMessage("It's a tie!");
        } else if (isGameOver(newBoard) === true) {
            if (activePlayer) {
                player1.incPlayerScore();
                displayController.incScoreDisplay(1);
                displayController.displayMessage(player1.getPlayerName() + " wins!");
            } else {
                player0.incPlayerScore();
                displayController.incScoreDisplay(0);
                displayController.displayMessage(player0.getPlayerName() + " wins!");
            }

            displayController.displayMessage(`The score is ${player0.getPlayerScore()}-${player1.getPlayerScore()}`);

        } else {
            activePlayer = !activePlayer;
            if (activePlayer) {
                displayController.displayMessage(`It is ${player1.getPlayerName()}'s turn`);
            } else {
                displayController.displayMessage(`It is ${player0.getPlayerName()}'s turn`);
            }
        }
    }

    function isGameOver(board) {
        const winPositions = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        if (winPositions.some((win) => win.every((winPos) => board[winPos] === false) || 
                                       win.every((winPos) => board[winPos] === true))) {
            return true;
        }

        if (board.every((cell) => cell !== -1)) {
            return -1;
        }

        return false;
    }

    return {getActivePlayer, setActivePlayer, onMarkPlaced, isGameOver};
};


function createDisplayController() {
    function displayBoard(board) {
        console.log(`${+board[0]} ${+board[1]} ${+board[2]}
                     ${+board[3]} ${+board[4]} ${+board[5]}
                     ${+board[6]} ${+board[7]} ${+board[8]}`)
    }

    function displayMessage(msg) {
        const p = document.querySelector('#message');
        p.textContent = msg;
    }

    function incScoreDisplay(player) {
        const scoreDiv = document.querySelectorAll('.score');
        scoreDiv[player].textContent++;
    }

    function resetScoreDisplay() {
        const scoreDiv = document.querySelectorAll('.score');
        scoreDiv[0].textContent = 0;
        scoreDiv[1].textContent = 0;
    }

    return {displayBoard, displayMessage, incScoreDisplay, resetScoreDisplay};
}


const board = createBoard();
const player0 = createPlayer();
player0.setPlayerName("Player 1");
const player1 = createPlayer();
player1.setPlayerName("Player 2");
const gameController = createGameController();
const displayController = createDisplayController();

addEventListener('click', (e) => {
    e.preventDefault();
    
    if (e.target.nodeName === "IMG" && e.target.getAttribute("src") === "img/empty.png" &&
        !gameController.isGameOver(board.getBoard())) {
        if (gameController.getActivePlayer()) {
            e.target.src = "img/retro_o.png";
        } else {
            e.target.src = "img/retro_x.png";
        }

        const parent = e.target.parentNode;
        const i = Array.from(parent.parentNode.children).indexOf(parent);
        parent.style.pointerEvents = "none";
        board.setBoard(i);
    }

    if (e.target.id === "new-game") {
        const gridDiv = document.querySelector('.grid');
        for (elem of gridDiv.children) {
            elem.style.pointerEvents = "auto";
            for (img of elem.children) {
                img.src = "img/empty.png";
            }
        }

        board.resetBoard();
        gameController.setActivePlayer(false);
    }

    if (e.target.id === "reset-score") {
        displayController.resetScoreDisplay();
        player0.resetPlayerScore();
        player1.resetPlayerScore();
    }
});

for (let input of document.querySelectorAll("input")) {
    input.addEventListener('blur', (e) => {
        if (e.target.placeholder === "Player 1") {
            player0.setPlayerName(e.target.value);
        } else {
            player1.setPlayerName(e.target.value);
        }
    });
}