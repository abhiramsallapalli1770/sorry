
const CORRECT_PASSWORD = "AmmuAbhi"; // <-- change password here

const lockScreen = document.getElementById("lockScreen");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const wrongPass = document.getElementById("wrongPass");

function checkPassword(){
    if(passwordInput.value === CORRECT_PASSWORD){
        lockScreen.style.display = "none";
    } else {
        wrongPass.classList.remove("hidden");
        passwordInput.value = "";
        passwordInput.placeholder = "Try again...";
    }
}

unlockBtn.addEventListener('click', checkPassword);

// So she can press Enter also
passwordInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') checkPassword();
});
const bgMusic=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");
const forgiveBtn=document.getElementById("forgiveBtn");
const talkBtn=document.getElementById("talkBtn")
const actionButtons=document.getElementById("actionButtons");
const responseMessage=
document.getElementById("responseMessage");
let isPlaying = false;
bgMusic.volume=0.5;

musicBtn.addEventListener('click',()=>{
    if(isPlaying){
        bgMusic.pause();
        musicBtn.textContent='▶️ Play Song';
        musicBtn.classList.remove('playing');

    }
    else{
        bgMusic.play();
        musicBtn.textContent='❚❚ Pause Song';
        musicBtn.classList.add('playing');
    }
    isPlaying=!isPlaying
});
// Save music for us.html page
bgMusic.addEventListener('timeupdate', ()=>{
    localStorage.setItem("musicTime", bgMusic.currentTime);
    localStorage.setItem("musicPlaying", !bgMusic.paused);
});

forgiveBtn.addEventListener('click',()=>{
    actionButtons.classList.add('hidden');
    responseMessage.textContent="love you soo much ammulu ,naaku oka muddu pedthava??💗.";
    responseMessage.classList.remove('hidden');
});


talkBtn.addEventListener('click',()=>{
actionButtons.classList.add('hidden');
responseMessage.textContent=
"ekkuva sepu ila neetho maatladakunda undalenu bangaaraaaammmmmmmmm , please tvaraga call chey ammuluuuu";
responseMessage.classList.remove('hidden')
})