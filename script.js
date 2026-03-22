console.log("lets write Javascript");
let FolderParam = 'Assets/NCS';

(async function (folderParam) {

    let folder = folderParam; // Make folder updatable

    // let data = await fetch(`http://127.0.0.1:5500/Frontend/Projects/Spotify_Clone/${folder}/`);
    let data = await fetch(`/Frontend/Projects/Spotify_Clone/${folder}/`);
    let response = await data.text();
    // console.log(response);   // response type is string 

    let parser = new DOMParser(); // Basically DOMParser() is used to convert string into DOMDocument  

    let doc = parser.parseFromString(response, 'text/html');  // let doc = parser.parseFromString(string, mimeType)
    // text → content text based hai
    // html → content HTML format me hai



    let musicname = doc.querySelectorAll("ul li a");
    console.log(musicname);
    // console.log(typeof (musicname));


    let currsong = new Audio();


    // $$$$$$$$$$$$$ PLAY THE SONGS $$$$$$$$$$$$$$

    function playaudio(track, pause) {
        // console.log("MUSIC KA NAME"+musicname);
        // currsong.src = encodeURI(`http://127.0.0.1:5500/Frontend/Projects/Spotify_Clone/${folder}/${musicname}`);
        currsong.src = encodeURI(`/Frontend/Projects/Spotify_Clone/${folder}/${track}`);
        // console.log(currsong.src);
        if (!pause) {
            currsong.play();
        }

        console.log(track);

        let Playsong = document.querySelector(".songinfo");
        Playsong.innerHTML = `${track}.`.replaceAll('%20', " ");

    }


    function songtimeupdate(duration) {
        let minute = (duration / 60);
        let seconds = duration % 60;

        minute = Number(minute.toFixed(0));
        seconds = Number(seconds.toFixed(0));

        if (seconds < 10) {
            seconds = "0" + (seconds);
        }

        if (minute < 10) {
            minute = "0" + (minute);
        }

        // console.log(`${minute} : ${seconds}`);
        return (`${minute} : ${seconds}`);
    }



    // ############ RAW SOURCES or SRC OF SONGS (Array)  ##############
    let Rawsongsarr = [];
    for (let i = 0; i < musicname.length; i++) {
        if (musicname[i].href.endsWith('.mp3')) {
            Rawsongsarr.push(musicname[i].href);
        }
    }





    // ###########  Songs array 
    let songsarr = [];

    for (let i = 0; i <= musicname.length - 1; i++) {
        let element = musicname[i];
        let song = element.querySelector('.name').innerHTML;
        if (song.endsWith('mp3')) {
            songsarr.push(song);
        }
        let singer = "Yogi";
        // console.log(song);
        if (element.href.endsWith(".mp3")) {

            let songsul = document.querySelector(".songlist ul");
            songsul.innerHTML += ` <li class="flex rounded cursor"> <img class="svgs" src="music.svg" alt=""> <div class="info"><p class="songname">${song}</p> <p class="singer" >${singer}</p> </div > <div class="playnow flex items-center"> <p> Play Now </p> <img class="svgs cursor" src="play.svg" alt=""> </div> </li > `;
        }
    }

    // console.log(songsarr);

    playaudio(songsarr[0], true);
    let M = currsong.src;
    currsong.addEventListener("loadeddata", () => {
        document.querySelector('.songduration').innerText = songtimeupdate(currsong.currentTime) + ' / ' + songtimeupdate(currsong.duration);
    })



    let cardarr = document.getElementsByClassName('card');
    console.log(cardarr);
    Array.from(cardarr).forEach((e) => {
        e.addEventListener('click', () => {
            Play.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160C96 124.7 124.7 96 160 96z"/></svg>'

        })
    })




    // $$$$$$$$$$$$$$$$$$$   Attach an Event Listener to each song   $$$$$$$$$$$$$$$

    let liarr = Array.from(document.querySelector(".songlist ul").getElementsByTagName('li'));
    liarr.forEach((e) => {
        let music = e.querySelector('.songname').innerText;
        e.addEventListener("click", (ele) => {
            // console.log(e.querySelector('.songname').innerText);
            let currmusic = e.querySelector('.songname').innerText;
            document.querySelector("#play").innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160C96 124.7 124.7 96 160 96z"/></svg>';
            playaudio(currmusic);
            document.querySelector(".songinfo").innerText = currmusic;
        })
    })


    // $$$$$$$$$ Attach an Event Listener to Previous, Play & Next btn $$$$$$$$$

    let Play = document.querySelector("#play");
    Play.addEventListener("click", () => {
        if (currsong.paused) {
            currsong.play();
            Play.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160C96 124.7 124.7 96 160 96z"/></svg>'

        } else {
            currsong.pause();
            Play.innerHTML = '<svg id="play" class="svgs cursor" xmlns="http://www.w3.org/2000/svg"viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)"d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/></svg>'
        }
    })


    let Prev = document.querySelector("#previous");
    Prev.addEventListener("click", () => {
        const currentFile = (() => {
            try {
                const url = new URL(currsong.src);
                return decodeURIComponent(url.pathname.split('/').pop() || "");
            } catch {
                return "";
            }
        })();

        let index = songsarr.indexOf(currentFile);
        if (index === -1) index = 0;

        const prevIndex = (index - 1 + songsarr.length) % songsarr.length;
        playaudio(songsarr[prevIndex]);
    })


    // console.log(songsarr);

    let Next = document.querySelector("#next");
    Next.addEventListener("click", () => {
        // currsong.src is a full URL; grab just the filename to match songsarr entries
        const currentFile = (() => {
            try {
                const url = new URL(currsong.src);
                return decodeURIComponent(url.pathname.split('/').pop() || "");
            } catch {
                return "";
            }
        })();

        let index = songsarr.indexOf(currentFile);
        // If we can't find it, default to the first song
        if (index === -1) index = 0;

        const nextIndex = (index + 1) % songsarr.length;
        playaudio(songsarr[nextIndex]);
    });





    // ############# addEvent Listener for Hambargar 

    let Hambargar = document.querySelector('.right .Hambargar img');
    Hambargar.addEventListener('click', () => {
        document.querySelector('.left').style.left = 0;
    })


    // ############# addEvent Listener for Cross

    let Cross = document.querySelector('.left #cross img');
    Cross.addEventListener('click', () => {
        document.querySelector('.left').style.left = -100 + "%";
    })






    // $$$$$$$$$$$$ Listen for timeupdate event  $$$$$$$$$$$$$$



    currsong.addEventListener("timeupdate", () => {
        let CurrentSongTime = Number(currsong.currentTime).toFixed(0);

        let minute = Math.floor(Number(CurrentSongTime / 60).toFixed(2));
        let seconds = Math.floor(Number(CurrentSongTime % 60).toFixed(2));
        seconds = Number(seconds);

        if (seconds < 10) {
            seconds = '0' + seconds;
        }

        if (minute < 10) {
            minute = '0' + minute;
        }

        document.querySelector(".songduration").innerText = `${songtimeupdate(currsong.currentTime)} / ${songtimeupdate(currsong.duration)}`;




        // ################ seekbar styling #################
        document.querySelector(".circle").style.left = (currsong.currentTime / currsong.duration) * 100 + '%'

    })



    // $$$$$$$$$$$$$$$$$ Attach an Event Listener to seekbar ###########

    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector('.circle').style.left = percent + '%';
        currsong.currentTime = (currsong.duration * percent) / 100;
    })


    // ####### Attach an EventListener to Silent mode/ Volume Donw Instantly

    let VolumeDown = document.querySelector(".AudioBar #VolumeDown");
    VolumeDown.addEventListener("click", (e) => {
        VolumeUp.style.display = "block";
        VolumeDown.style.display = "none";
        currsong.volume = 1;
        let range = document.querySelector('.AudioBar').getElementsByTagName("input");
        // console.log(range);

    })



    let VolumeUp = document.querySelector('.AudioBar #VolumeUp');
    VolumeUp.addEventListener("click", (e) => {
        VolumeUp.style.display = "none";
        VolumeDown.style.display = "block";
        currsong.volume = 0;
        let range = document.querySelector('.AudioBar').getElementsByTagName("input");
        // console.log(range);
        range.value = 0;
    })
    // console.log(VolumeUp);



    // $$$$$$$$ Attach AddevntListenr to raise and down the volume
    let VolumeBar = document.querySelector('.AudioBar').getElementsByTagName('input')[0];
    VolumeBar.addEventListener("change", (e) => {
        // console.log(e);
        // console.log(e.target.value);
        currsong.volume = (e.target.value) / 100;
    })



    // $$$$$$$$$ Load the Playlist WhenEver Card is Clicked 

    Array.from(document.getElementsByClassName('card')).forEach(e => {
        e.addEventListener('click', async item => {
            const selectedFolder = item.currentTarget.dataset.folder; // Get "CS" or "NCS"
            folder = `Assets/${selectedFolder}`; // Update the folder variable

            // Fetch the new folder's songs
            // const data = await fetch(`http://127.0.0.1:5500/Frontend/Projects/Spotify_Clone/${folder}/`);
            const data = await fetch(`/Frontend/Projects/Spotify_Clone/${folder}/`);
            const response = await data.text();

            // Parse the new folder's HTML to get songs
            const newDoc = parser.parseFromString(response, 'text/html');
            const newMusicList = newDoc.querySelectorAll("ul li a");

            // Clear the old data
            songsarr.length = 0;
            document.querySelector(".songlist ul").innerHTML = "";

            // Populate with new songs
            for (let i = 0; i < newMusicList.length; i++) {
                const element = newMusicList[i];
                if (element.href.endsWith('.mp3')) {
                    const song = element.querySelector('.name')?.innerHTML || element.innerText;
                    songsarr.push(song);

                    const singer = "Yogi";
                    const songsul = document.querySelector(".songlist ul");
                    songsul.innerHTML += ` <li class="flex rounded cursor"> <img class="svgs" src="music.svg" alt=""> <div class="info"><p class="songname">${song}</p> <p class="singer">${singer}</p> </div> <div class="playnow flex items-center"> <p> Play Now </p> <img class="svgs cursor" src="play.svg" alt=""> </div> </li>`;
                }
            }

            // Play the first song from new folder
            if (songsarr.length > 0) {
                playaudio(songsarr[0]);
            }

            // Re-attach event listeners to the new song list items
            let liarr = Array.from(document.querySelector(".songlist ul").getElementsByTagName('li'));
            liarr.forEach((listItem) => {
                listItem.addEventListener("click", (e) => {
                    const currmusic = listItem.querySelector('.songname').innerText;
                    document.querySelector("#play").innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160C96 124.7 124.7 96 160 96z"/></svg>';
                    playaudio(currmusic);
                });
            });
        });
    });










})(FolderParam);







