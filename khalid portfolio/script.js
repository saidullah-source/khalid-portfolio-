// 1. Enter Screen & Sound Trigger
function startExperience() {
    document.getElementById('enter-screen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('enter-screen').classList.add('hidden');
        document.getElementById('main-content').classList.remove('hidden');
    }, 500);

    // Play Sound
    const audio = document.getElementById('bg-sound');
    audio.play().catch(e => console.log("Audio play failed: ", e));
}

// 2. Developer Modal Toggle
function toggleDev() {
    const modal = document.getElementById('dev-modal');
    if (modal.classList.contains('active')) {
        modal.classList.remove('active');
    } else {
        modal.classList.add('active');
    }
}

// 3. Shayari Engine (Auto Changing)
const shayaris = [
    "Aukat ki baat mat kar dost, mera code bina error ke run hota hai! 😎",
    "Bihar se hain lala, hamara code bhi desi hota hai aur attitude bhi. 🚜",
    "Log bolte hain code nahi aata, hum bolte hain beta tumhare hosh udana aata hai. 🔥",
    "I'm a Developer, I don't have a life, I just have a high-end portfolio. 💻",
    "Khalid naam hai, badnaam mat karna, varna code se tabahi macha denge. 💀",
    "Xtylish Reyan ki coding aur Khalid ka swag, dushman ke liye kafi hai. ⚡",
    "Don't study me, you won't graduate. 😉",
    "Mera portfolio 5 lakh ka nahi, meri mehnat ka hai. 💎",
    "Bade developer sirf baatein karte hain, hum portfolio banate hain. 🚀"
];

let shayariIndex = 0;
setInterval(() => {
    const box = document.getElementById('dynamic-shayari');
    box.innerText = shayaris[shayariIndex];
    shayariIndex = (shayariIndex + 1) % shayaris.length;
}, 3000);

// 4. Page Generation Logic (Emojis, Text, Gifs)
const pageData = [
    { emoji: "🤑", title: "Money Maker", desc: "The 5 Lakh Project Setup", gif: "https://media.giphy.com/media/67ThRZlYBzybLcPs46/giphy.gif" },
    { emoji: "🔥", title: "Roast Room", desc: "For fake developers", gif: "https://media.giphy.com/media/XqpnXaeZPnupy/giphy.gif" },
    { emoji: "💀", title: "Ghost Mode", desc: "Code so fast it's scary", gif: "https://media.giphy.com/media/2Faz3vwTExEhtY0ta/giphy.gif" },
    { emoji: "🚜", title: "Bihar Power", desc: "Raw Strength & Hustle", gif: "https://media.giphy.com/media/PZk2Nn8oIfkFa/giphy.gif" },
    { emoji: "💻", title: "Matrix Base", desc: "Welcome to the real world", gif: "https://media.giphy.com/media/VbOq6aZqNtv9u/giphy.gif" }
];

function generatePages() {
    const container = document.getElementById('pages-container');
    container.innerHTML = ""; // Clear existing
    
    // Generating 20 pages (You can increase this loop to 50+)
    for(let i = 0; i < 20; i++) {
        // Pick a random data set
        const randomData = pageData[Math.floor(Math.random() * pageData.length)];
        
        container.innerHTML += `
            <div class="page-card" onclick="openPage('${randomData.title}', '${randomData.emoji}', '${randomData.desc}', '${randomData.gif}')">
                <div class="card-emoji">${randomData.emoji}</div>
                <h2>${randomData.title} ${i+1}</h2>
                <p>Click to open animated page</p>
            </div>
        `;
    }
    
    document.querySelector('.unlock-btn').innerText = "🔥 PAGES UNLOCKED 🔥";
}

// 5. Open Full Animated Page Viewer
function openPage(title, emoji, desc, gifUrl) {
    document.getElementById('viewer-title').innerText = title;
    document.getElementById('viewer-emoji').innerText = emoji;
    document.getElementById('viewer-desc').innerText = desc;
    document.getElementById('viewer-gif').src = gifUrl;
    
    document.getElementById('page-viewer').classList.add('active');
}

function closeViewer() {
    document.getElementById('page-viewer').classList.remove('active');
}