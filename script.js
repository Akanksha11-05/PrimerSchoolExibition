

const bar = document.querySelector(".progress-bar");
const preloader = document.getElementById("preloader");
const website = document.getElementById("website");

let progress = 0;

const loading = setInterval(() => {

    progress++;

    bar.style.width = progress + "%";

    if(progress >= 100){

        clearInterval(loading);

        preloader.style.opacity = "0";

        setTimeout(() => {

            preloader.style.display = "none";

            website.style.opacity = "1";

            document.body.style.overflow = "auto";

        },1000);

    }

},25);




window.addEventListener("scroll", function () {

    const header = document.getElementById("header");

    if (window.scrollY > 80) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});



const schoolLogos = [
    "HarrowLogo.jpg",
    "ShrewsburLogo.png",
    "KingsClgLogo.jpg",
    "WoodStockSchoollogo.jpg",
    "TheAgaKhanAcademyLogo.jpg",
    "DoonLogo.png",
    "WelhamLogo.png",
    "HopetownLogo.png",
    "Logo1.png",
    "Logo2.png"
];

const schoolLogoGrid = document.getElementById("schoolLogoGrid");

schoolLogoGrid.innerHTML = "";

// Har logo ke liye upar aur niche same logo
schoolLogos.forEach((logo) => {
    schoolLogoGrid.innerHTML += `
        <div class="school-logo-card">
            <img src="${logo}" alt="School Logo">
        </div>

        <div class="school-logo-card">
            <img src="${logo}" alt="School Logo">
        </div>
    `;
});





/*==========================
  IMAGE COLUMN ANIMATION
===========================*/

const leftTrack = document.querySelector(".column-one .gallery-track");
const middleTrack = document.querySelector(".column-two .gallery-track");
const rightTrack = document.querySelector(".column-three .gallery-track");

function autoScroll(track, speed, pause = false) {

    let position = 0;
    let paused = false;

    function animate() {

        if (paused) {
            requestAnimationFrame(animate);
            return;
        }

        position += speed;

        track.style.transform = `translateY(-${position}px)`;

        // duplicate images ke half height ke baad reset
        if (position >= track.scrollHeight / 2) {
            position = 0;
        }

        // Middle column pause
        if (pause && position >= track.scrollHeight / 4) {

            paused = true;

            setTimeout(() => {

                paused = false;

            }, 3000);

        }

        requestAnimationFrame(animate);
    }

    animate();
}

autoScroll(leftTrack, 0.5);
autoScroll(middleTrack, 0.45, true);
autoScroll(rightTrack, 0.6);





const submitBtn = document.querySelector(".submit-btn");

submitBtn.addEventListener("click", function () {

    this.classList.toggle("active");

});