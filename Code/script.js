/* ================= SECTION 1 LOGIC ================= */
(function() { 
    const storyText = document.getElementById('s1-story-text');
    const doorContainer = document.getElementById('s1-door-container');
    const magicDoor = document.getElementById('s1-magic-door');
    const whiteFlash = document.getElementById('s1-white-flash');
    const cinematicIntro = document.getElementById('s1-cinematic-intro');
    const welcomeScreen = document.getElementById('s1-welcome-screen');
    const finalMessage = document.getElementById('s1-final-message');
    const musicPrompt = document.getElementById('s1-music-prompt');
    const btnMusicOn = document.getElementById('s1-btn-music-on');
    const btnMusicOff = document.getElementById('s1-btn-music-off');
    const bgMusic = document.getElementById('s1-bg-music');
    const tapText = document.getElementById('s1-tap-text');

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    async function typeText(text, speed = 60) {
        storyText.innerText = ""; 
        storyText.style.transition = 'none'; 
        storyText.style.opacity = '1'; 
        storyText.style.transform = 'none'; 
        for (let i = 0; i < text.length; i++) {
            storyText.innerText += text.charAt(i);
            await sleep(speed); 
        }
    }

    async function eraseText(speed = 25) {
        let currentText = storyText.innerText;
        while (currentText.length > 0) {
            currentText = currentText.substring(0, currentText.length - 1); 
            storyText.innerText = currentText;
            await sleep(speed); 
        }
    }

    async function playIntroSequence() {
        const fastDates = ["Jan-01...", "Jan-02...", "Jan-03...", "Jan-04...", "Jan-06..."];
        for (let i = 0; i < fastDates.length; i++) {
            await typeText(fastDates[i], 80); 
            await sleep(200);                 
            await eraseText(25);              
            await sleep(100);                 
        }
        await sleep(400); 

        storyText.innerText = "Jan 07.";
        storyText.classList.add('s1-special-date'); 
        storyText.style.transform = 'scale(1.5)';
        storyText.style.opacity = '1'; 
        
        await sleep(50); 
        storyText.style.transform = 'scale(0.8)'; 
        storyText.style.opacity = '1'; 
        
        await sleep(3000); 
        storyText.style.transform = 'scale(1.5)'; 
        storyText.style.opacity = '0'; 
        
        await sleep(1500); 
        storyText.classList.remove('s1-special-date'); 
        storyText.style.transform = 'none'; 
        storyText.innerText = "";

        storyText.style.transition = 'opacity 1.5s ease-in-out'; 
        const lines = ["Some days are Normal...", "But today is very special."];
        for (let i = 0; i < lines.length; i++) {
            storyText.innerText = lines[i];
            storyText.style.opacity = '1'; 
            await sleep(2500);
            storyText.style.opacity = '0'; 
            await sleep(1500);
        }

        storyText.classList.add('s1-hidden');
        await sleep(500);
        doorContainer.classList.remove('s1-hidden');
        setTimeout(() => doorContainer.classList.add('s1-fade-in'), 50);
    }

    magicDoor.addEventListener('click', async () => {
        tapText.style.opacity = '0';
        doorContainer.style.opacity = '0';
        
        whiteFlash.style.transform = 'translate(-50%, -50%) scale(200)';
        await sleep(2000);
        
        welcomeScreen.classList.remove('s1-hidden');
        welcomeScreen.style.opacity = '1';
        cinematicIntro.classList.add('s1-hidden'); 
        
        await sleep(500);
        finalMessage.style.opacity = '1';
        
        await sleep(4000);
        finalMessage.style.opacity = '0';
        await sleep(1500);
        
        // === CLEANUP AND SECTION 2 START ===
        welcomeScreen.classList.add('s1-hidden');
        
        if(bgMusic) { bgMusic.pause(); bgMusic.remove(); }
        
        cinematicIntro.remove();
        welcomeScreen.remove();
        musicPrompt.remove();
        
        document.getElementById('s2-container').style.display = 'block';
    });

    function startExperience(playMusic) {
        if (playMusic && bgMusic) {
            bgMusic.play().catch(error => console.log("Audio error:", error));
        }
        musicPrompt.style.opacity = '0';
        setTimeout(() => {
            musicPrompt.classList.add('s1-hidden');
            playIntroSequence(); 
        }, 800);
    }

    btnMusicOn.addEventListener('click', () => startExperience(true));
    btnMusicOff.addEventListener('click', () => startExperience(false));
})();
/* ================= END SECTION 1 LOGIC ================= */



/* ================= SECTION 2 LOGIC (Updated to Black Fade) ================= */
(function() { 
    let walkSpeed = 1.2, currentIndex = 0, animationID;
    
    document.getElementById('s2-ribbon-trigger').addEventListener('click', function() {
        const ribbonSound = document.getElementById('s2-ribbon-sound');
        const journeyMusic = document.getElementById('s2-bg-music');

        document.getElementById('s2-classic-bow').classList.add('s2-bow-fall');
        document.getElementById('s2-r-left').classList.add('s2-fall');
        document.getElementById('s2-r-right').classList.add('s2-fall');

        if(ribbonSound) {
            ribbonSound.play().catch(e => console.log("Sound error:", e));
            ribbonSound.onended = function() {
                if(journeyMusic) {
                    journeyMusic.volume = 0; 
                    journeyMusic.play().catch(e => console.log("Music error:", e));
                    let vol = 0;
                    let fadeInterval = setInterval(() => {
                        if (vol < 0.9) { 
                            vol += 0.1;
                            journeyMusic.volume = vol;
                        } else {
                            clearInterval(fadeInterval);
                        }
                    }, 200);
                }
            };
        } else if (journeyMusic) { 
            journeyMusic.play().catch(e => console.log("Music error:", e));
        }

        setTimeout(() => {
            document.getElementById('s2-ribbon-screen').style.opacity = '0';
            setTimeout(() => {
                document.getElementById('s2-ribbon-screen').remove(); 
                initStars();
                setTimeout(showNextMessage, 1000);
            }, 1000);
        }, 800);
    });

    function showNextMessage() {
        const msgs = document.querySelectorAll('.s2-message-text');
        if (currentIndex >= msgs.length) {
            // NAYA LOGIC: FOG KI JAGAH BLACK FADE CHALEGA
            setTimeout(triggerBlackFade, 1000); 
            return;
        }
        msgs[currentIndex].classList.add('s2-visible');
        setTimeout(() => {
            msgs[currentIndex].classList.remove('s2-visible');
            msgs[currentIndex].classList.add('s2-exit');
            currentIndex++;
            setTimeout(showNextMessage, 1000);
        }, 3500);
    }

    // NAYA FUNCTION: SMOOTH BLACK SCREEN (0 Lag)
    function triggerBlackFade() {
        cancelAnimationFrame(animationID); // Stop stars animation
        
        const blackFade = document.getElementById('s2-black-fade');
        blackFade.style.display = 'block';
        
        setTimeout(() => {
            blackFade.classList.add('s2-active'); // Fade in black screen
        }, 50);

        // Wait for black screen to cover everything, then show switch
        setTimeout(() => {
            // Free memory (Delete canvas and carpet behind the black screen)
            const starCanvas = document.getElementById('s2-star-canvas');
            if(starCanvas) starCanvas.remove();
            const carpetUI = document.getElementById('s2-carpet-ui');
            if(carpetUI) carpetUI.remove();

            // Show Switch Board
            const magicBtnContainer = document.getElementById('s2-magic-button-container');
            magicBtnContainer.style.display = 'flex';
            setupRealSwitch();
        }, 2600); 
    }

    function setupRealSwitch() {
        const sw = document.getElementById('s2-light-switch');
        sw.addEventListener('click', () => {
            if(sw.classList.contains('s2-on')) return;
            sw.classList.add('s2-on');
            
            const bgMusic = document.getElementById('s2-bg-music');
            if(bgMusic) { bgMusic.pause(); bgMusic.remove(); }

            setTimeout(() => {
                const blast = document.createElement('div');
                blast.className = 's2-light-blast';
                document.getElementById('s2-container').appendChild(blast);
                
                setTimeout(() => {
                    // Yahan Section 2 poora delete hoga aur Section 3 start hoga
                    document.getElementById('s2-container').remove(); 
                    document.getElementById('s3-container').style.display = 'block';
                }, 600);
            }, 300);
        });
    }

    function initStars() {
        const canvas = document.getElementById('s2-star-canvas'), ctx = canvas.getContext('2d');
        let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
        let stars = Array.from({length: 120}, () => ({x:(Math.random()-0.5)*w*2, y:(Math.random()-0.5)*h*2, z:Math.random()*w}));
        function animate() {
            ctx.fillStyle = "rgba(5,5,5,0.4)"; ctx.fillRect(0,0,w,h);
            stars.forEach(s => {
                s.z -= walkSpeed; if(s.z<=0) s.z=w;
                let x=(s.x/s.z)*w+w/2, y=(s.y/s.z)*h+h/2, sz=(1-s.z/w)*3;
                ctx.fillStyle=`rgba(255,255,255,${1-s.z/w})`; ctx.beginPath(); ctx.arc(x,y,sz,0,Math.PI*2); ctx.fill();
            });
            animationID = requestAnimationFrame(animate);
        }
        animate();
    }
})();
/* ================= END SECTION 2 LOGIC ================= */



/* ================= SECTION 3 LOGIC ================= */
(function() { 
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === "style") {
                const displayStyle = window.getComputedStyle(document.getElementById('s3-container')).getPropertyValue('display');
                if (displayStyle !== 'none') {
                    startSection3();
                    observer.disconnect(); 
                }
            }
        });
    });
    observer.observe(document.getElementById('s3-container'), { attributes: true });

    function startSection3() {
        try { emailjs.init("gRWV9U423peljntUH"); } catch(e) { console.log("EmailJS init err:", e); }

        const bgMusic = document.getElementById('s3-bg-music');
        const bfliesContainer = document.getElementById('s3-butterflies-container');
        const preWishPopup = document.getElementById('s3-pre-wish-popup');
        const wishPopup = document.getElementById('s3-wish-popup');
        const sendWishBtn = document.getElementById('s3-send-wish-btn');
        const wishInput = document.getElementById('s3-wish-input');
        const nextStepPopup = document.getElementById('s3-next-step-popup');
        const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

        if(bgMusic) { bgMusic.play().catch(e => console.log("S3 Music Err:", e)); }

        const specificColors = [ ["#ffb6c1", "#ffc0cb"], ["#c084fc", "#e9d5ff"], ["#ffffff", "#f3f4f6"], ["#fde047", "#fef08a"], ["#7dd3fc", "#bae6fd"], ["#86efac", "#bbf7d0"] ];

        function createButterfly(index) {
            const colorPair = specificColors[index]; const bodyColor = colorPair[0];
            const butterflySVG = `
            <svg viewBox="0 0 200 200">
            <path d="M98 68 Q 80 40, 75 45" fill="none" stroke="${bodyColor}" stroke-width="3" stroke-linecap="round"/>
            <path d="M102 68 Q 120 40, 125 45" fill="none" stroke="${bodyColor}" stroke-width="3" stroke-linecap="round"/>
            <g class="s3-left-wing">
                <path d="M100 100 C30 20, 10 90, 90 115 C60 85, 70 70, 100 100" fill="${colorPair[0]}"/>
                <path d="M100 100 C40 150, 20 180, 95 150 C70 130, 80 120, 100 100" fill="${colorPair[1]}"/>
                <circle cx="60" cy="50" r="8" fill="#000000" /><circle cx="70" cy="140" r="5" fill="#000000" />
            </g>
            <g class="s3-right-wing">
                <path d="M100 100 C170 20, 190 90, 110 115 C140 85, 130 70, 100 100" fill="${colorPair[0]}"/>
                <path d="M100 100 C160 150, 180 180, 105 150 C130 130, 120 120, 100 100" fill="${colorPair[1]}"/>
                <circle cx="140" cy="50" r="8" fill="#000000" /><circle cx="130" cy="140" r="5" fill="#000000" />
            </g>
            <rect x="96" y="65" width="8" height="80" fill="${bodyColor}" rx="4"/>
            </svg>`;
            
            const butterfly = document.createElement("div"); 
            butterfly.className = "s3-butterfly"; 
            butterfly.innerHTML = butterflySVG;
            const size = Math.random() * 30 + 40; 
            butterfly.style.width = size + "px"; butterfly.style.height = size + "px";
            let currentX = Math.random() * (window.innerWidth - 100); 
            let currentY = Math.random() * (window.innerHeight - 100);
            butterfly.style.transform = `translate(${currentX}px, ${currentY}px)`;

            butterfly.addEventListener('click', () => { 
                if(bgMusic) { bgMusic.pause(); }

                preWishPopup.classList.remove('s3-hidden'); 
                setTimeout(() => preWishPopup.classList.remove('s3-popup-hidden'), 50); 
                
                setTimeout(() => {
                    preWishPopup.classList.add('s3-popup-hidden');
                    setTimeout(() => {
                        preWishPopup.classList.add('s3-hidden');
                        wishPopup.classList.remove('s3-hidden');
                        setTimeout(() => wishPopup.classList.remove('s3-popup-hidden'), 50);
                    }, 600); 
                }, 3500);
            });

            bfliesContainer.appendChild(butterfly); 
            flyRandomly(butterfly, currentX, currentY);
        }

        function flyRandomly(butterfly, currentX, currentY) {
            const newX = Math.random() * (window.innerWidth - 100); const newY = Math.random() * (window.innerHeight - 100);
            const duration = Math.random() * 3000 + 2000; butterfly.style.transition = `transform ${duration}ms ease-in-out`;
            const rotation = (newX > currentX) ? 15 : -15; butterfly.style.transform = `translate(${newX}px, ${newY}px) rotate(${rotation}deg)`;
            setTimeout(() => flyRandomly(butterfly, newX, newY), duration);
        }

        for(let i=0; i<6; i++){ setTimeout(() => createButterfly(i), i * 300); }

        sendWishBtn.addEventListener('click', async () => {
            const wishText = wishInput.value.trim();
            if(!wishText) { alert("Please write a wish first... ✨"); return; } 

            sendWishBtn.innerText = "Sending...";

            try {
                emailjs.send("service_qiy1b7b", "template_iizikzo", { message: wishText })
                .catch((err) => console.log("Email Error:", err));
            } catch(e) {}

            wishPopup.classList.add('s3-popup-hidden');
            setTimeout(() => wishPopup.classList.add('s3-hidden'), 600);

            if(bgMusic) { bgMusic.play(); }

            await sleep(400); 
            launchBalloons(); 
            
            await sleep(1000); 
            startColdSparks();

            setTimeout(() => {
                nextStepPopup.classList.remove('s3-hidden');
                setTimeout(() => nextStepPopup.classList.remove('s3-popup-hidden'), 50);
            }, 6000);
        });

        document.getElementById('s3-btn-stay').addEventListener('click', () => {
            nextStepPopup.classList.add('s3-popup-hidden');
            setTimeout(() => nextStepPopup.classList.add('s3-hidden'), 600);
        });

        // NAYA LOGIC: S3 DELETE KAREGA AUR S4 PAR JAYEGA
// Section 3 ke andar 'Next Step' button ko dhoondein aur use aise update karein:
/* --- Section 3 ke andar 'Next Step' button wala part dhoondiye --- */

        document.getElementById('s3-btn-next').addEventListener('click', () => {
    // 1. Music band karo
    const s3Music = document.getElementById('s3-bg-music');
    if(s3Music) { s3Music.pause(); s3Music.remove(); }
    
    // 2. Popup chupao
    const nextStepPopup = document.getElementById('s3-next-step-popup');
    nextStepPopup.classList.add('s3-popup-hidden');
    
    setTimeout(() => {
        // 3. Section 3 ko memory se delete karo
        document.getElementById('s3-container').remove(); 
        
        // 4. Section 4 (Video) ko dikhao
        const s4 = document.getElementById('s4-container');
        const video = document.getElementById('s4-finale-video');
        
        if(s4) s4.style.display = 'block';
        
        // 5. VIDEO PLAY + ONENDED LOGIC (Yahan add hoga)
        if(video) {
            video.play().catch(e => console.log("Video play error:", e));
            
            // JAB VIDEO KHATAM HO JAYE (Automatic Trigger)
            video.onended = function() {
                // Section 4 hatao
                document.getElementById('s4-container').remove(); 
                
                // Section 5 (Gift Box) dikhao
                const s5 = document.getElementById('s5-container');
                if(s5) {
                    s5.style.display = 'flex'; // 'flex' use karein taaki centering sahi rahe
                }
                console.log("Video Finished! Gift Box Section Started!");
            };
        }
    }, 600);
});



        function launchBalloons() {
            const balloonColors = ['radial-gradient(circle at 30% 30%, #ffb6c1, #ff69b4)', 'radial-gradient(circle at 30% 30%, #fde047, #ca8a04)', 'radial-gradient(circle at 30% 30%, #7dd3fc, #0284c7)' ];
            const positions = ['20%', '50%', '80%']; 
            for(let i=0; i<3; i++) {
                let balloon = document.createElement('div');
                balloon.className = 's3-balloon';
                balloon.style.background = balloonColors[i];
                balloon.style.left = positions[i];
                let sparkle = document.createElement('div');
                sparkle.className = 's3-balloon-sparkle';
                balloon.appendChild(sparkle);
                document.getElementById('s3-balloon-container').appendChild(balloon);
                setTimeout(() => balloon.remove(), 3500); 
            }
        }

        function startColdSparks() {
            var duration = 3000; var end = Date.now() + duration;
            var interval = setInterval(function() {
                if (Date.now() > end) { return clearInterval(interval); }
                try {
                    confetti({ particleCount: 15, angle: 60, spread: 25, startVelocity: 55, origin: { x: 0, y: 1 }, colors: ['#ffd700', '#ffffff', '#ffb6c1'], ticks: 150, gravity: 0.8 });
                    confetti({ particleCount: 15, angle: 120, spread: 25, startVelocity: 55, origin: { x: 1, y: 1 }, colors: ['#ffd700', '#ffffff', '#ffb6c1'], ticks: 150, gravity: 0.8 });
                } catch(e) {}
            }, 150); 
        }
    }
})();
/* ================= END SECTION 3 LOGIC ================= */


/* ================= SECTION 5 & 6 LOGIC ================= */
let s5IsOpened = false;
let s5SequenceFinished = false;

function openS5Gift() {
    if (s5IsOpened) return; 
    s5IsOpened = true;

    const giftContainer = document.getElementById('s5-svg-gift');
    const giftLid = document.getElementById('s5-gift-lid');
    const guldasta = document.getElementById('s5-guldasta');
    const card = document.getElementById('s5-premium-card');
    
    // NAYA MUSIC LOGIC
    const s5Music = document.getElementById('s5-bg-music'); 
    if(s5Music) {
        s5Music.volume = 0; 
        s5Music.play().catch(e => console.log("Music play error:", e));
        
        let vol = 0;
        let fadeInterval = setInterval(() => {
            if (vol < 0.9) {
                vol += 0.1;
                s5Music.volume = vol;
            } else {
                clearInterval(fadeInterval);
            }
        }, 200);
    }

    // Step 1: Wobble roko aur Lid hatao
    giftContainer.classList.add('s5-stop-wobble');
    giftLid.classList.add('s5-open-lid'); 
    
    // Step 2: Guldasta nikal kar center mein aayega
    setTimeout(() => {
        guldasta.classList.add('s5-guldasta-center');
    }, 600);

    // Step 3: Guldasta top-left shift hoga
    setTimeout(() => {
        guldasta.classList.remove('s5-guldasta-center');
        guldasta.classList.add('s5-guldasta-top-left');
    }, 4000);

    // Step 4: Premium Card Pop-up hoga
    setTimeout(() => {
        card.classList.add('s5-show-card');
        s5SequenceFinished = true; 
    }, 5500);

    // FIX: Ye timer ab function ke ANDAR hai! Gift khulne ke 8 sec baad button aayega.
    setTimeout(() => {
        const closeBtn = document.getElementById('s5-close-btn');
        if(closeBtn) closeBtn.style.display = 'block';
    }, 8000); 
}

// Tap to Zoom Guldasta functionality
document.getElementById('s5-guldasta').addEventListener('click', function() {
    if (!s5SequenceFinished) return;
    if (this.classList.contains('s5-guldasta-zoom')) return;

    this.classList.add('s5-guldasta-zoom');

    setTimeout(() => {
        this.classList.remove('s5-guldasta-zoom');
    }, 3000); 
});

// SECTION 6 (Final Goodbye Logic)
function finishWebsite() {
    // Music band karein
    const s5Music = document.getElementById('s5-bg-music');
    if(s5Music) s5Music.pause();

    // Section 5 hatao aur Section 6 (End) dikhao
    document.getElementById('s5-container').style.opacity = '0';
    document.getElementById('s5-container').style.transition = 'opacity 1s ease';
    
    setTimeout(() => {
        document.getElementById('s5-container').remove(); 
        document.getElementById('s6-final-screen').style.display = 'flex';
    }, 1000);
}
/* ================= END SECTION 5 & 6 LOGIC ================= */
