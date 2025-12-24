// Tạo hiệu ứng tuyết rơi
function createSnowflakes() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    const snowflakeSymbols = ['❄', '❅', '❆', '*'];
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 2 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowflakesContainer.appendChild(snowflake);
    }
}

// Tạo đèn nhấp nháy xung quanh cây thông
function createLights() {
    const lightsContainer = document.querySelector('.lights');
    const numberOfLights = 20;
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#ff0088'];
    
    // Tính toán vị trí đèn theo hình tròn
    for (let i = 0; i < numberOfLights; i++) {
        const light = document.createElement('div');
        light.className = 'light';
        
        // Góc tính bằng radian (mỗi đèn cách nhau đều)
        const angle = (2 * Math.PI / numberOfLights) * i;
        
        // Bán kính của hình tròn (50% của container)
        const radius = 45; // phần trăm
        
        // Tính toán vị trí x, y theo công thức hình tròn
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        
        light.style.left = x + '%';
        light.style.top = y + '%';
        light.style.backgroundColor = colors[i % colors.length];
        light.style.color = colors[i % colors.length];
        
        // Delay animation khác nhau để tạo hiệu ứng nhấp nháy ngẫu nhiên
        light.style.animationDelay = (Math.random() * 1.5) + 's';
        
        lightsContainer.appendChild(light);
    }
}

// Xử lý mở/đóng hộp quà
function initGiftBox() {
    const giftButton = document.getElementById('giftButton');
    const giftBox = document.getElementById('giftBox');
    const closeBtn = document.getElementById('closeBtn');
    
    giftButton.addEventListener('click', function() {
        giftBox.classList.add('show');
        // Tạo hiệu ứng rung nhẹ cho button
        giftButton.style.animation = 'shake 0.5s';
        setTimeout(() => {
            giftButton.style.animation = '';
        }, 500);
    });
    
    closeBtn.addEventListener('click', function() {
        giftBox.classList.remove('show');
    });
    
    // Đóng khi click ra ngoài hộp quà
    giftBox.addEventListener('click', function(e) {
        if (e.target === giftBox) {
            giftBox.classList.remove('show');
        }
    });
    
    // Đóng bằng phím ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && giftBox.classList.contains('show')) {
            giftBox.classList.remove('show');
        }
    });
}

// Thêm animation shake cho button
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Khởi tạo khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    createSnowflakes();
    createLights();
    initGiftBox();
    
    // Thêm hiệu ứng cho các quả bóng khi hover
    const ornaments = document.querySelectorAll('.ornament');
    ornaments.forEach(ornament => {
        ornament.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3)';
            this.style.transition = 'transform 0.3s ease';
        });
        ornament.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Xử lý responsive cho đèn khi resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Có thể cập nhật lại vị trí đèn nếu cần
        const lightsContainer = document.querySelector('.lights');
        if (lightsContainer) {
            // Lights sẽ tự động điều chỉnh vì sử dụng %
        }
    }, 250);
});