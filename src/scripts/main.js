document.addEventListener('DOMContentLoaded', () => {
    console.log("ROVER Magazine Initializing...");

    // Simulate loading/decoding
    setTimeout(() => {
        document.querySelector('.loader').style.opacity = '0';
        // Initialize FlipBook
        const book = new FlipBook('book');
    }, 1000);

    // Audio context for sound (Optional - implementation later)
});
