(function () {
    var canvas = document.getElementById('game-canvas');
    var ctx = canvas.getContext('2d');
    var startBtn = document.getElementById('start-btn');
    var restartBtn = document.getElementById('restart-btn');
    var scoreEl = document.getElementById('score');
    var gameOverEl = document.getElementById('game-over');
    var finalScoreEl = document.getElementById('final-score');

    var gridSize = 20;
    var tileCount;
    var snake = [];
    var food = { x: 5, y: 5 };
    var dx = 0;
    var dy = 0;
    var score = 0;
    var gameInterval;
    var isGameOver = false;

    function init() {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        startBtn.addEventListener('click', startGame);
        restartBtn.addEventListener('click', startGame);

        document.addEventListener('keydown', handleKeyDown);
    }

    function resizeCanvas() {
        var parent = canvas.parentElement;
        var size = Math.min(parent.clientWidth - 40, parent.clientHeight - 40);
        // Force square canvas aligned to grid
        size = Math.floor(size / gridSize) * gridSize;
        canvas.width = size;
        canvas.height = size;
        tileCount = canvas.width / gridSize;

        if (!gameInterval && !isGameOver) {
            drawInitial();
        }
    }

    function startGame() {
        snake = [
            { x: 10, y: 10 },
            { x: 10, y: 11 },
            { x: 10, y: 12 }
        ];
        food = getRandomFood();
        dx = 0;
        dy = -1;
        score = 0;
        scoreEl.innerText = score;
        isGameOver = false;
        gameOverEl.className = 'hidden';

        if (gameInterval) clearInterval(gameInterval);
        gameInterval = setInterval(gameLoop, 100);
    }

    function gameLoop() {
        moveSnake();
        if (checkCollision()) {
            endGame();
            return;
        }

        if (snake[0].x === food.x && snake[0].y === food.y) {
            score += 10;
            scoreEl.innerText = score;
            food = getRandomFood();
        } else {
            snake.pop();
        }

        draw();
    }

    function moveSnake() {
        var head = { x: snake[0].x + dx, y: snake[0].y + dy };
        snake.unshift(head);
    }

    function checkCollision() {
        var head = snake[0];

        // Wall collision
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            return true;
        }

        // Self collision
        for (var i = 1; i < snake.length; i++) {
            if (snake[i].x === head.x && snake[i].y === head.y) {
                return true;
            }
        }

        return false;
    }

    function getRandomFood() {
        var newFood;
        var collision = true;

        while (collision) {
            newFood = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };
            collision = false;
            for (var i = 0; i < snake.length; i++) {
                if (snake[i].x === newFood.x && snake[i].y === newFood.y) {
                    collision = true;
                    break;
                }
            }
        }
        return newFood;
    }

    function handleKeyDown(e) {
        e.preventDefault();
        switch (e.keyCode) {
            case 37: // Left
                if (dx === 1) break;
                dx = -1; dy = 0;
                break;
            case 38: // Up
                if (dy === 1) break;
                dx = 0; dy = -1;
                break;
            case 39: // Right
                if (dx === -1) break;
                dx = 1; dy = 0;
                break;
            case 40: // Down
                if (dy === -1) break;
                dx = 0; dy = 1;
                break;
        }
    }

    function draw() {
        // Clear background
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw food
        ctx.fillStyle = '#ff00ff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ff00ff';
        ctx.fillRect(food.x * gridSize + 2, food.y * gridSize + 2, gridSize - 4, gridSize - 4);

        // Draw snake
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#00ffff';
        ctx.fillStyle = '#00ffff';
        for (var i = 0; i < snake.length; i++) {
            ctx.fillRect(snake[i].x * gridSize + 1, snake[i].y * gridSize + 1, gridSize - 2, gridSize - 2);
        }

        // Reset shadow for next frame
        ctx.shadowBlur = 0;
    }

    function drawInitial() {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ffff';
        ctx.font = '20px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText('PRESS START', canvas.width / 2, canvas.height / 2);
    }

    function endGame() {
        clearInterval(gameInterval);
        isGameOver = true;
        finalScoreEl.innerText = score;
        gameOverEl.className = '';
    }

    init();
})();
