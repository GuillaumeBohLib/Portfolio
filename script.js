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