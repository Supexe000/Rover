class FlipBook {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.pages = Array.from(this.container.querySelectorAll('.page'));
        this.total = this.pages.length;
        this.current = 0; // Number of pages flipped (0 = start)
        
        this.init();
    }

    init() {
        // Set initial z-indexes
        this.updateZIndexes();

        // Event Listeners
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') this.next();
            if (e.key === 'ArrowLeft') this.prev();
        });

        // Click zones
        document.addEventListener('click', (e) => {
            const width = window.innerWidth;
            if (e.clientX > width / 2) {
                this.next();
            } else {
                this.prev();
            }
        });
    }

    updateZIndexes() {
        this.pages.forEach((page, index) => {
            if (index < this.current) {
                // Flipped stack (Left)
                // Higher index needed on top of left stack ?
                // If we flip page 0, it goes to left. Then flip page 1, it goes on TOP of page 0.
                // So flipped pages: z-index ~ index
                page.style.zIndex = index + 1;
            } else {
                // Unflipped stack (Right)
                // Page 0 is on top of Page 1.
                // So unflipped pages: z-index ~ (total - index)
                page.style.zIndex = this.total - index;
            }
        });
    }

    next() {
        if (this.current < this.total) {
            const page = this.pages[this.current];
            page.classList.add('flipped');
            this.current++;
            this.updateZIndexes();
        }
    }

    prev() {
        if (this.current > 0) {
            this.current--;
            const page = this.pages[this.current];
            page.classList.remove('flipped');
            this.updateZIndexes();
        }
    }
}
