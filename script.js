
/* =================================
   LOVEBOX - JAVASCRIPT
================================= */

// Select HTML elements
const openGiftButton = document.getElementById("openGift");

const welcomeSection = document.querySelector(".welcome-section");

const surpriseSection = document.getElementById("surpriseSection");


// Open Gift Button Function
openGiftButton.addEventListener("click", function () {

    // Hide the welcome screen
    welcomeSection.style.display = "none";

    // Show the surprise section
    surpriseSection.style.display = "flex";

    // Scroll to the surprise section
    surpriseSection.scrollIntoView({
        behavior: "smooth"
    });

});


/* =================================
   OPEN THE LOVE LETTER
================================= */

const openLetterButton = document.getElementById("openLetter");

const envelope = document.getElementById("envelope");

const letterContent = document.getElementById("letterContent");


openLetterButton.addEventListener("click", function () {

    // Hide the envelope
    envelope.style.display = "none";

    // Reveal the letter
    letterContent.style.display = "block";

    // Scroll to the letter
    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
