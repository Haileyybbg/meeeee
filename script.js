const messages = [
    "No",
    "Are you sure?",
    "Pweeaaase?",
    "I BEG U ",
    "Don't do this to me :(",
    "I'm gonna cry...",
    "You're breaking my heart!",
    "Ur so meannn"
];

/* 1. Add your list of sad images here */
/* Make sure these files exist in your folder! */
const images = [
    "sad1.gif",
    "sad5.gif",
    "sad6.gif",
    "sad1.gif",
    "sad2.gif",
    "sad3.gif",
    "sad1.gif",
    "sad1.gif",
    "sad11.gif"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    const catImage = document.querySelector('.gif'); // 2. Select the image

    // Change the text
    noButton.textContent = messages[messageIndex];

    // 3. Change the Image
    // This loops through your images. If you run out of images, it starts over.
    catImage.src = images[messageIndex % images.length];

    // Move to the next step
    messageIndex = (messageIndex + 1) % messages.length;

    // Make the Yes button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    document.body.innerHTML = `
        <div class="animated-bg">
            <div class="row-left"></div>
            <div class="row-right"></div>
            <div class="row-left"></div>
            <div class="row-right"></div>
            <div class="row-left"></div>
        </div>
        <div class="container">
            <div class="title-bar">
                <span class="title-text">❤️ YAY!!!</span>
                <div class="window-controls">
                    <span class="minimize">_</span>
                    <span class="close">X</span>
                </div>
            </div>
            <div class="content">
                <h1>
                    ehehehe i'm just kidding <3 <br>
                    <br>
                    Happy Valentine's Day!!<br>
                    <br>
                    ❤️ Hailey
                </h1>
                <img src="melody22.gif" class="uwu" style="width: 250px;">
            </div>
        </div>
    `;
}