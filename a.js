function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    const hearts = ['❤️', '💖', '💕', '💗', '💓']; 

    heart.classList.add('floating-heart');
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
    
    
    heart.style.left = Math.random() * 100 + 'vw';
    
   
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    
   
    heart.style.fontSize = Math.random() * 20 + 15 + 'px';

    container.appendChild(heart);

    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}


setInterval(createHeart, 300);