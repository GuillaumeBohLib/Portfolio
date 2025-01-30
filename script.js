// Sound Toggle Functionality
let isSoundOn = true;
const toggleSoundButton = document.getElementById('toggle-sound');

// Toggle Sound On/Off
toggleSoundButton.addEventListener('click', () => {
    isSoundOn = !isSoundOn;
    toggleSoundButton.textContent = isSoundOn ? 'Mute Sound' : 'Unmute Sound';
    if (isSoundOn) {
        // Add sound playing logic if needed (audio playback here)
        console.log("Sound On");
    } else {
        // Add sound stopping logic if needed (audio pause here)
        console.log("Sound Off");
    }
});

// Scroll Reveal for Dynamic Content
const overlapContent = document.querySelector('.overlap-content');

// Scroll event listener to reveal content
window.addEventListener('scroll', () => {
    const revealPoint = overlapContent.offsetTop - window.innerHeight + 150;
    if (window.scrollY > revealPoint) {
        overlapContent.classList.remove('hidden');
    } else {
        overlapContent.classList.add('hidden');
    }
});

// Initially hide overlap content
overlapContent.classList.add('hidden');