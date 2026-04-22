class Pet {
    constructor(canvasId = 'petCanvas') {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();

        // Pet properties
        this.x = this.canvas.width / 2;
        this.y = this.canvas.height / 2;
        this.width = 60;
        this.height = 60;
        this.vx = 0;
        this.vy = 0;

        // State
        this.state = 'idle'; // idle, walking, sleeping, happy, thinking
        this.direction = 1; // 1 for right, -1 for left
        this.type = 'cat'; // cat, dog, fox
        this.animationFrame = 0;
        this.stateTimer = 0;
        this.lastActivityTime = Date.now();

        // Mouse tracking
        this.mouseX = this.canvas.width / 2;
        this.mouseY = this.canvas.height / 2;
        this.followMouse = true;

        // Event listeners
        window.addEventListener('resize', () => this.resizeCanvas());
        this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.canvas.addEventListener('click', (e) => this.onClick(e));

        this.startAnimation();
    }

    resizeCanvas() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }

    onMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouseX = e.clientX - rect.left;
        this.mouseY = e.clientY - rect.top;
        this.lastActivityTime = Date.now();

        if (this.state === 'idle' && Math.random() > 0.95) {
            this.lookAt(this.mouseX, this.mouseY);
        }
    }

    onClick(e) {
        this.lastActivityTime = Date.now();
        this.state = 'happy';
        this.stateTimer = 30;

        // Cute reaction
        const reactions = ['🎉', '😄', '🎊', '😻', '🐾'];
        const reaction = reactions[Math.floor(Math.random() * reactions.length)];

        this.showBubble(reaction);
    }

    lookAt(targetX, targetY) {
        const dx = targetX - this.x;
        if (dx > 0 && this.direction === -1) {
            this.direction = 1;
        } else if (dx < 0 && this.direction === 1) {
            this.direction = -1;
        }
    }

    startAnimation() {
        const animate = () => {
            this.update();
            this.draw();
            requestAnimationFrame(animate);
        };
        animate();
    }

    update() {
        const timeSinceActivity = Date.now() - this.lastActivityTime;

        // Auto-state transitions
        if (timeSinceActivity > 10000 && this.state !== 'sleeping') {
            this.state = 'sleeping';
            this.vx = 0;
            this.vy = 0;
        } else if (timeSinceActivity < 10000 && this.state === 'sleeping') {
            this.state = 'idle';
        }

        // State-specific updates
        switch (this.state) {
            case 'walking':
                this.updateWalking();
                break;
            case 'idle':
                this.updateIdle();
                break;
            case 'happy':
            case 'thinking':
                this.stateTimer--;
                if (this.stateTimer <= 0) {
                    this.state = 'idle';
                }
                break;
            case 'sleeping':
                this.updateSleeping();
                break;
        }

        // Movement
        this.x += this.vx;
        this.y += this.vy;

        // Boundary checking
        if (this.x - this.width / 2 < 0) {
            this.x = this.width / 2;
            this.direction = 1;
            this.changeDirection();
        }
        if (this.x + this.width / 2 > this.canvas.width) {
            this.x = this.canvas.width - this.width / 2;
            this.direction = -1;
            this.changeDirection();
        }
        if (this.y - this.height / 2 < 0) {
            this.y = this.height / 2;
        }
        if (this.y + this.height / 2 > this.canvas.height) {
            this.y = this.canvas.height - this.height / 2;
        }

        this.animationFrame++;
    }

    updateIdle() {
        this.vx *= 0.95;
        this.vy *= 0.95;

        // Random walking impulse
        if (Math.random() > 0.98) {
            this.state = 'walking';
            this.vx = (Math.random() - 0.5) * 4;
            this.vy = (Math.random() - 0.5) * 2;
            if (this.vx > 0) this.direction = 1;
            else if (this.vx < 0) this.direction = -1;
        }
    }

    updateWalking() {
        // Decelerate walking
        this.vx *= 0.98;
        this.vy *= 0.98;

        // Stop walking after a while
        if (Math.abs(this.vx) < 0.5 || Math.random() > 0.99) {
            this.state = 'idle';
            this.vx = 0;
            this.vy = 0;
        }
    }

    updateSleeping() {
        this.vx = 0;
        this.vy = 0;
    }

    changeDirection() {
        this.vx = this.direction * Math.random() * 2;
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw pet based on type
        switch (this.type) {
            case 'cat':
                this.drawCat();
                break;
            case 'dog':
                this.drawDog();
                break;
            case 'fox':
                this.drawFox();
                break;
        }
    }

    drawCat() {
        const x = this.x;
        const y = this.y;
        const scale = this.state === 'happy' ? 1.1 : 1;

        // Body
        this.ctx.fillStyle = '#FFA500';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y + 5, 30 * scale, 35 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Head
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 20 * scale, 25 * scale, 28 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Ears
        const earX1 = x - 15 * this.direction * scale;
        const earX2 = x + 15 * this.direction * scale;
        this.ctx.beginPath();
        this.ctx.moveTo(earX1, y - 45 * scale);
        this.ctx.lineTo(earX1 - 5 * this.direction, y - 60 * scale);
        this.ctx.lineTo(earX1 + 5 * this.direction, y - 50 * scale);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.moveTo(earX2, y - 45 * scale);
        this.ctx.lineTo(earX2 - 5 * this.direction, y - 60 * scale);
        this.ctx.lineTo(earX2 + 5 * this.direction, y - 50 * scale);
        this.ctx.fill();

        // Eyes
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.ellipse(x - 8 * this.direction, y - 22 * scale, 4 * scale, 6 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 8 * this.direction, y - 22 * scale, 4 * scale, 6 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Pupils
        this.ctx.fillStyle = 'black';
        const pupilX = this.state === 'sleeping' ? 0 : (this.mouseX - x) * 0.05;
        const pupilY = this.state === 'sleeping' ? 0 : (this.mouseY - y) * 0.05;

        this.ctx.beginPath();
        this.ctx.ellipse(x - 8 * this.direction + pupilX, y - 22 * scale + pupilY, 2, 3, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 8 * this.direction + pupilX, y - 22 * scale + pupilY, 2, 3, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Mouth
        this.ctx.strokeStyle = 'black';
        this.ctx.lineWidth = 1.5;
        this.ctx.beginPath();
        this.ctx.arc(x, y - 15 * scale, 3 * scale, 0, Math.PI, false);
        this.ctx.stroke();

        // Tail - wagging when walking
        if (this.state === 'walking' || this.state === 'happy') {
            const tailWag = Math.sin(this.animationFrame * 0.1) * 20;
            this.ctx.beginPath();
            this.ctx.moveTo(x - 20 * this.direction, y + 30 * scale);
            this.ctx.bezierCurveTo(
                x - 40 * this.direction + tailWag, y + 20 * scale,
                x - 50 * this.direction + tailWag, y - 10 * scale,
                x - 55 * this.direction + tailWag, y - 30 * scale
            );
            this.ctx.lineWidth = 5;
            this.ctx.strokeStyle = '#FFA500';
            this.ctx.stroke();
        }

        // Sleep mode Z's
        if (this.state === 'sleeping') {
            this.ctx.fillStyle = 'rgba(100, 100, 100, 0.7)';
            const zOffset = Math.sin(this.animationFrame * 0.05) * 5;
            this.ctx.font = '20px Arial';
            this.ctx.fillText('Z', x + 30 + zOffset, y - 40);
        }
    }

    drawDog() {
        const x = this.x;
        const y = this.y;
        const scale = this.state === 'happy' ? 1.1 : 1;

        // Body
        this.ctx.fillStyle = '#8B4513';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y + 5, 32 * scale, 33 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Head
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 18 * scale, 26 * scale, 30 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Ears
        this.ctx.beginPath();
        this.ctx.ellipse(x - 18 * this.direction * scale, y - 35 * scale, 10 * scale, 20 * scale, 0.3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 18 * this.direction * scale, y - 35 * scale, 10 * scale, 20 * scale, -0.3, 0, Math.PI * 2);
        this.ctx.fill();

        // Snout
        this.ctx.fillStyle = '#A0522D';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 8 * scale, 15 * scale, 12 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Eyes
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.ellipse(x - 8 * this.direction, y - 20 * scale, 5 * scale, 7 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 8 * this.direction, y - 20 * scale, 5 * scale, 7 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Pupils
        this.ctx.fillStyle = 'black';
        const pupilX = this.state === 'sleeping' ? 0 : (this.mouseX - x) * 0.05;
        const pupilY = this.state === 'sleeping' ? 0 : (this.mouseY - y) * 0.05;
        this.ctx.beginPath();
        this.ctx.ellipse(x - 8 * this.direction + pupilX, y - 20 * scale + pupilY, 2.5, 3.5, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 8 * this.direction + pupilX, y - 20 * scale + pupilY, 2.5, 3.5, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Nose
        this.ctx.fillStyle = 'black';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 10 * scale, 4 * scale, 5 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Tail
        if (this.state === 'happy') {
            const tailWag = Math.sin(this.animationFrame * 0.2) * 25;
            this.ctx.beginPath();
            this.ctx.moveTo(x - 25 * this.direction, y + 30 * scale);
            this.ctx.quadraticCurveTo(
                x - 50 * this.direction + tailWag, y,
                x - 60 * this.direction + tailWag, y - 20 * scale
            );
            this.ctx.lineWidth = 6;
            this.ctx.strokeStyle = '#8B4513';
            this.ctx.stroke();
        }

        // Tongue when happy
        if (this.state === 'happy') {
            this.ctx.fillStyle = '#FF69B4';
            this.ctx.beginPath();
            this.ctx.ellipse(x, y - 5 * scale, 3 * scale, 5 * scale, 0, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    drawFox() {
        const x = this.x;
        const y = this.y;
        const scale = this.state === 'happy' ? 1.1 : 1;

        // Body
        this.ctx.fillStyle = '#FF6347';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y + 8, 28 * scale, 32 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Head
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 18 * scale, 24 * scale, 28 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Ears (pointy)
        this.ctx.fillStyle = '#FF6347';
        this.ctx.beginPath();
        this.ctx.moveTo(x - 15 * this.direction * scale, y - 40 * scale);
        this.ctx.lineTo(x - 20 * this.direction * scale, y - 60 * scale);
        this.ctx.lineTo(x - 8 * this.direction * scale, y - 42 * scale);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.moveTo(x + 15 * this.direction * scale, y - 40 * scale);
        this.ctx.lineTo(x + 20 * this.direction * scale, y - 60 * scale);
        this.ctx.lineTo(x + 8 * this.direction * scale, y - 42 * scale);
        this.ctx.fill();

        // Ear inner
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.moveTo(x - 15 * this.direction * scale, y - 40 * scale);
        this.ctx.lineTo(x - 17 * this.direction * scale, y - 55 * scale);
        this.ctx.lineTo(x - 10 * this.direction * scale, y - 42 * scale);
        this.ctx.fill();

        // Snout
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 10 * scale, 12 * scale, 10 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Eyes
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.ellipse(x - 8 * this.direction, y - 20 * scale, 5 * scale, 6 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 8 * this.direction, y - 20 * scale, 5 * scale, 6 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Pupils
        this.ctx.fillStyle = 'black';
        const pupilX = this.state === 'sleeping' ? 0 : (this.mouseX - x) * 0.05;
        const pupilY = this.state === 'sleeping' ? 0 : (this.mouseY - y) * 0.05;
        this.ctx.beginPath();
        this.ctx.ellipse(x - 8 * this.direction + pupilX, y - 20 * scale + pupilY, 2, 3, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.ellipse(x + 8 * this.direction + pupilX, y - 20 * scale + pupilY, 2, 3, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Nose
        this.ctx.fillStyle = 'black';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y - 12 * scale, 3 * scale, 4 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Fluffy tail
        const tailWag = Math.sin(this.animationFrame * 0.08) * 15;
        this.ctx.strokeStyle = '#FF6347';
        this.ctx.lineWidth = 8;
        this.ctx.beginPath();
        this.ctx.moveTo(x - 20 * this.direction, y + 30 * scale);
        this.ctx.quadraticCurveTo(
            x - 45 * this.direction + tailWag, y + 10 * scale,
            x - 50 * this.direction + tailWag, y - 20 * scale
        );
        this.ctx.stroke();

        // Tail tip (white)
        this.ctx.strokeStyle = 'white';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.moveTo(x - 50 * this.direction + tailWag, y - 20 * scale);
        this.ctx.lineTo(x - 52 * this.direction + tailWag, y - 30 * scale);
        this.ctx.stroke();
    }

    showBubble(text) {
        const bubble = document.getElementById('speechBubble');
        const bubbleText = document.getElementById('bubbleText');

        bubbleText.textContent = text;
        bubble.classList.remove('hidden');

        setTimeout(() => {
            bubble.classList.add('hidden');
        }, 3000);
    }

    setPetType(type) {
        if (['cat', 'dog', 'fox'].includes(type)) {
            this.type = type;
        }
    }

    speak(text) {
        this.state = 'thinking';
        this.stateTimer = 60;
        this.showBubble(text);
    }

    sleep() {
        this.state = 'sleeping';
        this.lastActivityTime = Date.now() + 20000; // Extend activity time
    }

    wake() {
        this.state = 'idle';
        this.lastActivityTime = Date.now();
    }
}

// Initialize pet
const pet = new Pet('petCanvas');
