/*
 * ADITHI'S STORY - Interactive Storybook
 * 
 * HOW TO REPLACE IMAGE PLACEHOLDERS:
 * 1. Add your image files to a folder (e.g., 'images/')
 * 2. Replace the empty string in the 'img' property with the actual image path
 * 3. Example: img: 'images/page1.jpg'
 * 
 * HOW TO ADD NEW PAGES:
 * 1. Add a new object to the 'story' array below
 * 2. Each object should have 'text' and 'img' properties
 * 3. Update the page indicator logic if you change the total number of pages
 * 4. The navigation will automatically work with any number of pages
 */

// Story data - array of page objects
const story = [
    {
        text: "This book is dedicated to Ms. Adithi, a young girl with a heart full of dreams, kindness, and endless potential. May this story remind you of the incredible person you are and the beautiful journey that lies ahead.",
        img: "images/Gemini_Generated_Image_5boxgv5boxgv5box.png" // <!-- Replace with image path -->
    },
    {
        text: "Adithi was the youngest girl in her happy family. She was kind and good inside—she truly had a beautiful heart. But Adithi had one big problem: she got angry very easily.",
        img: "images/Gemini_Generated_Image_6vxade6vxade6vxa.png"
    },
    {
        text: "Every morning, Adithi started her day the same way. She was a devout Hindu, so she spent quiet time praying in front of the small temple at home. The smell of flowers and incense helped her feel calm and strong.",
        img: "images/Gemini_Generated_Image_dwdeyxdwdeyxdwde.png" // <!-- Replace with image path -->
    },
    {
        text: "Her college was far away, so she took a long bus journey every morning. The bus was often noisy and bumpy. To deal with the trip, Adithi was always on her mobile phone.",
        img: "images/Gemini_Generated_Image_ab6zdtab6zdtab6z.png" // <!-- Replace with image path -->
    },
    {
        text: "Adithi was a fantastic cook. When she finally put her phone down, she made magic in the kitchen. Cooking was her way to relax and show her family love. She made the best biryani and samosas!",
        img: "images/Gemini_Generated_Image_undtv5undtv5undt.png" // <!-- Replace with image path -->
    },
    {
        text: "One hot afternoon, an elderly woman with a large bag accidentally bumped into her on the bus, spilling juice all over Adithi's school papers.",
        img: "images/Gemini_Generated_Image_v8zeeav8zeeav8ze.png" // <!-- Replace with image path -->
    },
    {
        text: "At first, Adithi felt anger rising up. She wanted to yell! But then she saw the old woman's scared face and stopped herself. Adithi's kindness won over her temper.",
        img: "images/Gemini_Generated_Image_aed0dqaed0dqaed0.png" // <!-- Replace with image path -->
    },
    {
        text: "She took a deep breath and smiled. She used her mobile phone to search how to clean the stain, helped the woman, and shared cooking tips until they reached their stop.",
        img: "images/Gemini_Generated_Image_ydoq0qydoq0qydoq.png" // <!-- Replace with image path -->
    },
    {
        text: "That day, Adithi realized something important: her kindness was stronger than her temper. She was Adithi—a young woman with a loving heart, a mobile phone in her hand, a prayer in her soul, and always trying to be her best self.",
        img: "images/Gemini_Generated_Image_n0h6pgn0h6pgn0h6.png" // <!-- Replace with image path -->
    },
    {
        text: "But Adithi's biggest challenge was at home. She loved her family more than anything in the world—they were her first priority, her safe haven, her everything. Yet her anger often made her fight with her mother over small things.",
        img: "images/Gemini_Generated_Image_f3gn77f3gn77f3gn.png" // <!-- Replace with image path -->
    },
    {
        text: "Her elder sister had gone abroad for higher studies, and Adithi missed her terribly. Every week, she would call her sister to share stories and ask for advice. Festivals were the hardest—without her sister at home, the celebrations always felt a little incomplete. But those long calls reminded Adithi to be patient with their parents and stay strong.",
        img: "images/Gemini_Generated_Image_jlkm82jlkm82jlkm.png" // <!-- Replace with image path -->
    },
    {
        text: "One evening, after another argument with her mother, Adithi felt terrible. She realized that her anger was hurting the people she loved most. She decided to change, to be more patient and understanding.",
        img: "images/Gemini_Generated_Image_yomqcwyomqcwyomq.png" // <!-- Replace with image path -->
    },
    {
        text: "Adithi started helping her mother more around the house, cooking together, and listening instead of arguing. She learned that love means putting others' feelings before your own anger. Her family noticed the change and felt proud.",
        img: "images/Gemini_Generated_Image_6aujsd6aujsd6auj.png" // <!-- Replace with image path -->
    },
    {
        text: "But Adithi's journey didn't end there. Through her kindness and patience, she found something beautiful—true friends who loved and supported her. These friends became her chosen family, people who understood her struggles and celebrated her victories.",
        img: "images/Gemini_Generated_Image_2ekx8q2ekx8q2ekx.png" // <!-- Replace with image path -->
    },
    {
        text: "Her friends helped her through difficult times, shared her joys and sorrows, and reminded her that she was never alone. They supported her dreams, encouraged her when she felt down, and laughed with her during happy moments. Together, they created a circle of love and understanding that made Adithi's life richer and more meaningful.",
        img: "images/Gemini_Generated_Image_y6hlsyy6hlsyy6hl.png" // <!-- Replace with image path -->
    },
    {
        text: "As i am the one who made this book for you ,i wanted to say your really strongest women i know ,and i promise to be there for you anytime ,hope you liked it, The End.",
        img: "images/Gemini_Generated_Image_hb23fdhb23fdhb23.png" // <!-- Replace with image path -->
    }
];

// Current page index
let currentPage = 0;

// DOM elements
const storyTextElement = document.getElementById('storyText');
const storyImgElement = document.getElementById('storyImg');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');
const pageNumberElement = document.getElementById('pageNumber');

// Function to play page turn sound (placeholder for future sound effects)
function playPageTurnSound() {
    // You can add actual sound files here later
    // For now, we'll create a subtle audio feedback
    console.log("📖 Page turn sound effect!");
    
    // Optional: Add a subtle vibration if device supports it
    if (navigator.vibrate) {
        navigator.vibrate(50); // Short vibration
    }
}

// Function to display current page with dramatic flip effect
function displayPage(pageIndex, direction = 'next') {
    const page = story[pageIndex];
    const book = document.querySelector('.book');
    const leftPage = document.querySelector('.left-page');
    const rightPage = document.querySelector('.right-page');
    const leftContent = leftPage.querySelector('.page-content');
    const rightContent = rightPage.querySelector('.page-content');
    
    // Play sound effect
    playPageTurnSound();
    
    // Add dramatic boom flip animation
    book.classList.add('boom-flip');
    
    // Add page-specific flip animations
    if (direction === 'next') {
        leftPage.classList.add('flip-left');
        rightPage.classList.add('flip-right');
    } else {
        leftPage.classList.add('flip-right');
        rightPage.classList.add('flip-left');
    }
    
    // Add content fade effect
    leftContent.classList.add('flip-content');
    rightContent.classList.add('flip-content');
    
    // Update content after a short delay for smooth transition
    setTimeout(() => {
        // Update text
        storyTextElement.textContent = page.text;
        
        // Update image (only if image path is provided)
        if (page.img && page.img.trim() !== '') {
            storyImgElement.src = page.img;
            storyImgElement.style.display = 'block';
        } else {
            storyImgElement.style.display = 'none';
        }
        
        // Update page indicator and page number
        pageIndicator.textContent = `Page ${pageIndex + 1} of ${story.length}`;
        pageNumberElement.textContent = pageIndex + 1;
        
        // Update button states
        prevBtn.disabled = pageIndex === 0;
        nextBtn.disabled = pageIndex === story.length - 1;
        
        // Special styling for "The End" page
        if (pageIndex === story.length - 1) {
            storyTextElement.classList.add('the-end');
        } else {
            storyTextElement.classList.remove('the-end');
        }
    }, 200);
    
    // Clean up animation classes after animation completes
    setTimeout(() => {
        book.classList.remove('boom-flip');
        leftPage.classList.remove('flip-left', 'flip-right');
        rightPage.classList.remove('flip-left', 'flip-right');
        leftContent.classList.remove('flip-content');
        rightContent.classList.remove('flip-content');
    }, 800);
}

// Event listeners for navigation
prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        displayPage(currentPage, 'prev');
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage < story.length - 1) {
        currentPage++;
        displayPage(currentPage, 'next');
    }
});

// Function to open the book (show story pages)
function openBook() {
    const closedBook = document.getElementById('closedBook');
    const openBook = document.getElementById('openBook');
    const navigation = document.querySelector('.navigation');
    
    // Hide closed book and show open book
    closedBook.style.display = 'none';
    openBook.style.display = 'flex';
    navigation.style.display = 'flex';
    
    // Initialize the story
    displayPage(currentPage);
}

// Function to add Sai's image (call this when you have the image)
function addSaiImage(imagePath = "images/sai-cartoon-boy.png") {
    const saiImage = document.getElementById('saiImage');
    const placeholder = saiImage.nextElementSibling;
    
    // Test if image exists
    const testImg = new Image();
    testImg.onload = function() {
        saiImage.src = imagePath;
        saiImage.style.display = 'block';
        placeholder.style.display = 'none';
    };
    testImg.onerror = function() {
        // Image doesn't exist, keep showing placeholder
        saiImage.style.display = 'none';
        placeholder.style.display = 'flex';
    };
    testImg.src = imagePath;
}

// Initialize - show closed book first
document.addEventListener('DOMContentLoaded', function() {
    // Hide navigation initially
    document.querySelector('.navigation').style.display = 'none';
    
    // Show closed book
    document.getElementById('closedBook').style.display = 'flex';
    document.getElementById('openBook').style.display = 'none';
    
    // Try to load Sai's image (will show placeholder if image doesn't exist)
    addSaiImage('images/sai-cartoon-boy.png');
});
