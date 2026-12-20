
// 1. DENIAL
const videoPart1 = [
    { src: "videos/video5.mp4", caption: "They're coming back." }, // Looking at an old photo and smiling
    { src: "videos/video8.mp4", caption: "Nothing has changed." }, // Setting two cups of coffee
    { src: "videos/video15.mp4", caption: "I just need to wait." }, // Making space beside her on the couch
    { src: "videos/video10.mp4", caption: "Maybe I imagined it." }, // Typing a message but never sending it
    { src: "videos/video9.mp4", caption: "I'll see you tomorrow." } // Setting an extra place at the table
];


// 2. ANGER
const videoPart2 = [
    { src: "videos/video7.mp4", caption: "Why did you leave?" }, // Crumpling a piece of paper
    { src: "videos/video4.mp4", caption: "It's not fair." }, // Throwing a photograph onto a table
    { src: "videos/video14.mp4", caption: "You promised." }, // Slamming a drawer shut
    { src: "videos/video20.mp4", caption: "I did everything right." }, // Rapidly pacing a room
    { src: "videos/video23.mp4", caption: "SAY SOMETHING!" } // Staring directly into the camera
];


// 3. BARGAINING
const videoPart3 = [
    { src: "videos/video6.mp4", caption: "If only I had known." }, // Writing a letter
    { src: "videos/video19.mp4", caption: "Just one more chance." }, // Praying
    { src: "videos/video11.mp4", caption: "What if I had stayed?" }, // Re-reading old messages
    { src: "videos/video12.mp4", caption: "I'd give anything." }, // Holding a meaningful object
    { src: "videos/video1.mp4", caption: "Please, let this be a dream." } // Looking into a mirror
];


// 4. DEPRESSION
const videoPart4 = [
    { src: "videos/video16.mp4", caption: "Everything is quiet." }, // Sitting alone on the floor
    { src: "videos/video17.mp4", caption: "I can't get out of bed." }, // Lying in bed staring at the ceiling
    { src: "videos/video18.mp4", caption: "Nothing feels the same." }, // Wrapped in a blanket
    { src: "videos/video21.mp4", caption: "I don't know what comes next." }, // Slowly walking down a hallway
    { src: "videos/video2.mp4", caption: "I miss you." } // Watching rain through a window
];


// 5. ACCEPTANCE
const videoPart5 = [
    { src: "videos/video13.mp4", caption: "It happened." }, // Putting away an old object
    { src: "videos/video3.mp4", caption: "I'll carry you with me." }, // Looking at a photograph with a slight smile
    { src: "videos/video24.mp4", caption: "I can keep going." }, // Taking a deep breath
    { src: "videos/video22.mp4", caption: "Some things are meant to stay behind." }, // Walking away from the camera
    { src: "videos/video25.mp4", caption: "Goodbye." } // Opening a door and stepping outside
];

	const musicTracks = [
							"sounds/music01.mp3",
							"sounds/music02.mp3",
							"sounds/music03.mp3"
					];

const bgMusic = document.getElementById("bgMusic");
const replayBtn = document.getElementById("replayBtn");
const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player")
const titleText = document.getElementById("titleText"); // NEW

function picker(array) {
	const randomIndex = Math.floor(Math.random() * array.length);
	console.log("Random word:", array[randomIndex]);
	return array[randomIndex];
	
}

titleOverlay.addEventListener("click", buildVideo);

	let playlist = []; // creates an empty array
	let currentIndex = 0;

function buildVideo() {
	replayBtn.style.display = "none";
	titleOverlay.classList.add("playing");
	player.classList.add("fullscreen");
	
	
		if (bgMusic) {
	bgMusic.src = picker(musicTracks); // random music pick
	bgMusic.currentTime = 0;
	bgMusic.volume = 1;
	bgMusic.play().catch(err => {
	console.warn("Music play interrupted:", err);
	});
	}

	playlist = [
		picker(videoPart1),
		picker(videoPart2),
		 picker(videoPart3),
    	picker(videoPart4),
    	picker(videoPart5)
	];
	
currentIndex = 0;

	playCurrent();
}

function playCurrent() {
	const current = playlist[currentIndex]; // { src: "...", caption: "..." }
	titleText.textContent = current.caption;
	
	player.src = current.src;
	player.load();
	player.play().catch(err => {
console.warn("Play interrupted (autoplay policy?):", err);
});
}

player.addEventListener("ended", () => {
    currentIndex++;
    if (currentIndex < playlist.length) {
        playCurrent();
    } else {
        console.log("All five parts finished.");
        // Show Replay button
        replayBtn.style.display = "block";
        // Fade out music
        fadeOutMusic();
    }
});

function fadeOutMusic() {
		if (!bgMusic) return;
		const fadeDuration = 3000; // total fade time in ms
		const steps = 30; // number of volume steps
		const stepTime = fadeDuration / steps;
		const volumeStep = bgMusic.volume / steps;
		const fadeInterval = setInterval(() => {
		// Reduce volume but never go below 0
		bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
		if (bgMusic.volume <= 0.01) {
		bgMusic.volume = 0;
		bgMusic.pause();
		clearInterval(fadeInterval);
		}
		}, stepTime);
		}
replayBtn.addEventListener("click", buildVideo);

