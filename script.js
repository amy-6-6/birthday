// Page transition
function goToRoom() {
  document.getElementById('welcomePage').classList.add('hidden');
  document.getElementById('roomPage').classList.remove('hidden');
  createConfetti();

  // Play background music
  const bgMusic = document.getElementById('bgMusic');
  bgMusic.volume = 0.3;
  bgMusic.play();
}

// Modals
function openNote() { document.getElementById('noteModal').style.display = 'block'; }
function openCake() { document.getElementById('cakeModal').style.display = 'block'; }
function openGift(n) {
  if(n === 1) document.getElementById('gift1Modal').style.display = 'block';
  else if(n === 2) document.getElementById('gift2Modal').style.display = 'block';
  else if(n === 3) document.getElementById('gift3Modal').style.display = 'block';
}
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

window.onclick = function(e) {
  const modals = document.getElementsByClassName('modal');
  for(let m of modals){ if(e.target === m) m.style.display='none'; }
}

function createConfetti() {
  const colors = ['#fd79a8', '#fdcb6e', '#00b894', '#e17055', '#6c5ce7'];
  
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = (Math.random() * 2) + 's';
    confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => { confetti.remove(); }, 5000);
  }
}