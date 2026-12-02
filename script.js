
/* =====================================
   ANNIVERSARY WEBSITE - MAIN JAVASCRIPT
   Baby ❤️ Sayang
   Together Since 03 December 2022
===================================== */


/* 1. IMAGE POPUP */

function openImage(image) {

    const modal = document.getElementById("imageModal");
    const largeImage = document.getElementById("largeImage");

    if (!modal || !largeImage || !image) return;

    largeImage.src = image.currentSrc || image.src;
    modal.style.display = "flex";

}

function closeImage() {

    const modal = document.getElementById("imageModal");

    if (modal) {
        modal.style.display = "none";
    }

}


/* 2. LOVE LETTER */

function openLetter() {

    const letter = document.getElementById("letterContent");

    if (!letter) return;

    if (letter.style.display === "block") {

        letter.style.display = "none";

    } else {

        letter.style.display = "block";
        playMusic();

    }

}


/* 3. FLOATING HEARTS ANIMATION */

function createFloatingHearts() {

    const heartContainer = document.getElementById("hearts");

    if (!heartContainer) return;

    heartContainer.innerHTML = "";

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (6 + Math.random() * 10) + "s";

        heart.style.animationDelay =
            Math.random() * 10 + "s";

        heartContainer.appendChild(heart);

    }

}


/* 4. BACKGROUND MUSIC */

async function playMusic() {

    const music = document.getElementById("bgMusic");

    if (!music) return false;

    music.volume = 0.5;

    try {

        await music.play();

        return true;

    } catch (error) {

        console.log("Music could not play:", error);

        return false;

    }

}


function toggleMusic() {

    const music = document.getElementById("bgMusic");

    if (!music) return;

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

    }

}


/* 5. OPENING SURPRISE */

function openSurprise() {

    const opening = document.getElementById("openingScreen");

    if (!opening) return;

    opening.classList.add("hide");

    playMusic();

}


/* 6. ANNIVERSARY COUNTER */

const anniversaryStartDate = new Date(2022, 11, 3, 0, 0, 0);


// Safely add calendar months without date rollover

function addCalendarMonths(date, amount) {

    const result = new Date(date);

    const originalDay = result.getDate();

    result.setDate(1);

    result.setMonth(result.getMonth() + amount);

    const lastDay = new Date(
        result.getFullYear(),
        result.getMonth() + 1,
        0
    ).getDate();

    result.setDate(Math.min(originalDay, lastDay));

    return result;

}


function updateAnniversaryCounter() {

    const now = new Date();

    let years = 0;
    let months = 0;
    let days = 0;
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    if (now >= anniversaryStartDate) {

        let cursor = new Date(anniversaryStartDate);

        // Calculate completed years

        while (true) {

            const next = addCalendarMonths(cursor, 12);

            if (next <= now) {

                cursor = next;
                years++;

            } else {

                break;

            }

        }


        // Calculate completed months

        while (true) {

            const next = addCalendarMonths(cursor, 1);

            if (next <= now) {

                cursor = next;
                months++;

            } else {

                break;

            }

        }


        // Calculate completed days

        while (true) {

            const next = new Date(cursor);

            next.setDate(next.getDate() + 1);

            if (next <= now) {

                cursor = next;
                days++;

            } else {

                break;

            }

        }


        // Calculate remaining hours, minutes and seconds

        let remaining = now - cursor;

        hours = Math.floor(remaining / 3600000);
        remaining %= 3600000;

        minutes = Math.floor(remaining / 60000);
        remaining %= 60000;

        seconds = Math.floor(remaining / 1000);

    }


    // Display counter safely

    const values = {
        years: years,
        months: months,
        days: days,
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0")
    };

    Object.entries(values).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }

    });

}


/* 7. HEART EXPLOSION EFFECT */

document.addEventListener("click", function(event) {

    if (event.target.closest("button, img, #imageModal")) {
        return;
    }

    for (let i = 0; i < 8; i++) {

        const heart = document.createElement("span");

        heart.className = "click-heart";
        heart.innerHTML = "❤️";

        heart.style.left = event.clientX + "px";
        heart.style.top = event.clientY + "px";

        heart.style.setProperty(
            "--moveX",
            (Math.random() - 0.5) * 180 + "px"
        );

        heart.style.setProperty(
            "--moveY",
            (Math.random() - 0.5) * 180 + "px"
        );

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 1200);

    }

});


/* 8. ANNIVERSARY DAY CELEBRATION */

function getOrdinal(number) {

    if (number % 100 >= 11 && number % 100 <= 13) {
        return number + "th";
    }

    switch (number % 10) {

        case 1: return number + "st";
        case 2: return number + "nd";
        case 3: return number + "rd";
        default: return number + "th";

    }

}


function checkAnniversaryDay() {

    const today = new Date();

    const isAnniversary =
        today.getMonth() === 11 &&
        today.getDate() === 3 &&
        today >= anniversaryStartDate;

    const greeting = document.getElementById(
        "anniversaryGreeting"
    );

    if (!greeting) return;

    if (isAnniversary) {

        greeting.style.display = "block";

        const heading = greeting.querySelector("h2");
        const message = greeting.querySelector("p");

        const anniversaryNumber =
            today.getFullYear() - 2022;

        if (heading) {

            heading.textContent =
                "Happy " + getOrdinal(anniversaryNumber) +
                " Anniversary, Baby & Sayang! ❤️";

        }

        if (message) {

            message.textContent =
                "Another beautiful year together. Forever to go! 🥹";

        }

    } else {

        greeting.style.display = "none";

    }

}


/* 9. CLOSE IMAGE USING ESCAPE KEY */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeImage();

    }

});


/* 10. INITIALISE WEBSITE */

document.addEventListener("DOMContentLoaded", function() {

    createFloatingHearts();

    updateAnniversaryCounter();

    checkAnniversaryDay();

    // Update counter and anniversary greeting every second

    setInterval(function() {

        updateAnniversaryCounter();

        checkAnniversaryDay();

    }, 1000);

});
