function updateVolume(value) {
    // Get a reference to the audio element
    var backgroundMusic = document.getElementById("backgroundMusic");


    // Set the volume (between 0 and 1)
    backgroundMusic.volume = value / 100;
}

var soundEffects = true
function playButtonSound() {
    var buttonSound = document.getElementById("buttonSound");
    if (soundEffects) {
        // Play the sound effect
        buttonSound.play();
    }
}




var audio = document.getElementById("backgroundMusic");
function pauseSound() {
    // Check if the sound is currently enabled or disabled
    if (audio.paused) {
        audio.play(); // Play the sound
    } else {
        audio.pause(); // Pause the sound
    }
}

let musicStarted = false
function playBackgroundMusic() {
    if (audio.paused && musicStarted == false) {
        audio.play(); // Play the sound
        musicStarted = true;

    }
}


function disableSoundEffects() {
    soundEffects = !soundEffects;
    var button = document.getElementsByClassName("soundEffects")[0];
    // Check the current background image URL
    if (button.style.backgroundImage === 'url("soundEffectOn.png")') {
        // Set the new background image URL
        button.style.backgroundImage = 'url("soundEffectOff.png")';
    } else {
        // Set the initial background image URL
        button.style.backgroundImage = 'url("soundEffectOn.png")';
    }
}
