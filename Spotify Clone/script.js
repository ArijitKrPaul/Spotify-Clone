let p = 0;
let vol = 0.1;

const playMusic = () => {
  if (p == 0) {
    audioElement.volume = vol;
    audioElement.play();
    p = 1;
    playButton.classList.remove("fa-circle-play");
    playButton.classList.add("fa-circle-pause");
    gif.style.opacity = 1;
    let songPlaying = document.getElementById(`${songIndex}`);
    songPlaying.classList.remove("fa-circle-play");
    songPlaying.classList.add("fa-circle-pause");
  } else if (p == 1) {
    audioElement.pause();
    p = 0;
    playButton.classList.remove("fa-circle-pause");
    playButton.classList.add("fa-circle-play");
    gif.style.opacity = 0;
    console.log(songIndex);
    let songPlaying = document.getElementById(`${songIndex}`);
    songPlaying.classList.add("fa-circle-play");
    songPlaying.classList.remove("fa-circle-pause");
  }
};

const nextSongPlay = () => {
  songIndex = songIndex + 1;
  audioElement.src = `songs/${songIndex}.mp3`;
  audioElement.currentTime = 0;
  audioElement.volume = vol;
  audioElement.play();
  playButton.classList.remove("fa-circle-play");
  playButton.classList.add("fa-circle-pause");
  songNameDisplay.innerText = `${songs[songIndex - 1].songName}`;
  makeAllplays();
  let songPlaying = document.getElementById(`${songIndex}`);
  songPlaying.classList.remove("fa-circle-play");
  songPlaying.classList.add("fa-circle-pause");
  gif.style.opacity = 1;
};

const prevSongPlay = () => {
  songIndex = songIndex - 1;
  audioElement.src = `songs/${songIndex}.mp3`;
  audioElement.currentTime = 0;
  audioElement.volume = vol;
  audioElement.play();
  playButton.classList.remove("fa-circle-play");
  playButton.classList.add("fa-circle-pause");
  songNameDisplay.innerText = `${songs[songIndex - 1].songName}`;
  makeAllplays();
  let songPlaying = document.getElementById(`${songIndex}`);
  songPlaying.classList.remove("fa-circle-play");
  songPlaying.classList.add("fa-circle-pause");
  gif.style.opacity = 1;
};

const changeVolume1 = () => {
  vol = vol + 0.1;
  audioElement.volume = vol;
  console.log(audioElement.volume);
};
const changeVolume2 = () => {
  vol = vol - 0.1;
  audioElement.volume = vol;
  console.log(audioElement.volume);
};

console.log("welcome to spotify");

//variables
let songIndex = 1;
let audioElement = new Audio(`songs/${songIndex}.mp3`);
let playButton = document.getElementById("masterPlay");
let incVolume = document.getElementById("incVol");
let decVolume = document.getElementById("decVol");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let prevSong = document.getElementById("prevSong");
let nextSong = document.getElementById("nextSong");
let songItem = Array.from(document.getElementsByClassName("songItem"));
let songNameDisplay = document.getElementById("songN");
const songs = [
  {
    songName: "Janam Janam",
    filePath: "songs/janamjanam.mp3",
    coverPage: "covers/cover1.jpg",
  },
  {
    songName: "ishq",
    filePath: "songs/ishq.mp3",
    coverPage: "covers/ishq.jpg",
  },
  {
    songName: "pasoori",
    filePath: "songs/pasoori.mp3",
    coverPage: "covers/pasoori.jpg",
  },
  {
    songName: "sapphire",
    filePath: "songs/sapphire.mp3",
    coverPage: "covers/sapphire.png",
  },
  {
    songName: "farebi",
    filePath: "songs/farebi.mp3",
    coverPage: "covers/farebi.jpg",
  },
  {
    songName: "1",
    filePath: "songs/farebi.mp3",
    coverPage: "covers/cover1.jpg",
  },

  {
    songName: "2",
    filePath: "songs/farebi.mp3",
    coverPage: "covers/cover1.jpg",
  },
  {
    songName: "3",
    filePath: "songs/farebi.mp3",
    coverPage: "covers/cover1.jpg",
  },

  {
    songName: "4",
    filePath: "songs/farebi.mp3",
    coverPage: "covers/cover1.jpg",
  },
  {
    songName: "5",
    filePath: "songs/farebi.mp3",
    coverPage: "covers/cover1.jpg",
  },
];

songItem.forEach((element, i) => {
  element.getElementsByTagName("img")[0].src = songs[i].coverPage;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});
//event listeners
incVolume.addEventListener("click", changeVolume1);
decVolume.addEventListener("click", changeVolume2);
playButton.addEventListener("click", playMusic);

audioElement.addEventListener("timeupdate", () => {
  //update seekbar
  progress = (audioElement.currentTime / audioElement.duration) * 100;
  myProgressBar.value = progress;
  if (progress == 100) {
    nextSongPlay();
  }
});

myProgressBar.addEventListener("change", () => {
  audioElement.currentTime =
    (myProgressBar.value * audioElement.duration) / 100;
});

const makeAllplays = () => {
  Array.from(document.getElementsByClassName("songItemPlay")).forEach(
    (element) => {
      element.classList.remove("fa-circle-pause");
      element.classList.add("fa-circle-play");
    }
  );
};

Array.from(document.getElementsByClassName("songItemPlay")).forEach(
  (element) => {
    element.addEventListener("click", (e) => {
      songIndex = parseInt(e.target.id);
      e.target.classList.remove("fa-circle-play");
      makeAllplays();
      e.target.classList.add("fa-circle-pause");
      audioElement.src = `songs/${songIndex}.mp3`;
      audioElement.currentTime = 0;
      audioElement.play();
      audioElement.volume = vol;
      playButton.classList.remove("fa-circle-play");
      playButton.classList.add("fa-circle-pause");
      songNameDisplay.innerText = `${songs[songIndex - 1].songName}`;
      p = 1;
      gif.style.opacity = 1;
      console.log(songIndex);
    });
  }
);

//previous song
prevSong.addEventListener("click", prevSongPlay);

nextSong.addEventListener("click", nextSongPlay);
