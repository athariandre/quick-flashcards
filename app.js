// Flashcard App State
let flashcards = [];
let currentCardIndex = 0;

// DOM Elements
const uploadSection = document.getElementById('upload-section');
const cardSection = document.getElementById('card-section');
const flashcard = document.getElementById('flashcard');
const cardFrontContent = document.getElementById('card-front-content');
const cardBackContent = document.getElementById('card-back-content');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const cardProgress = document.getElementById('card-progress');
const newDeckBtn = document.getElementById('new-deck-btn');

// Event Listeners
flashcard.addEventListener('click', flipCard);
prevBtn.addEventListener('click', previousCard);
nextBtn.addEventListener('click', nextCard);
newDeckBtn.addEventListener('click', () => location.reload());

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (cardSection.classList.contains('hidden')) return;

    if (e.key === 'ArrowLeft') {
        previousCard();
    } else if (e.key === 'ArrowRight') {
        nextCard();
    } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipCard();
    }
});

// Auto-load flashcards on page load
window.addEventListener('DOMContentLoaded', loadFlashcardsFromFolder);

// Load all flashcard files from the flashcards folder
async function loadFlashcardsFromFolder() {
    flashcards = [];
    const loadingMessage = document.getElementById('file-info');

    if (loadingMessage) {
        loadingMessage.textContent = 'Loading flashcards...';
    }

    try {
        // First, fetch the index file to get the list of flashcard files
        const indexResponse = await fetch('flashcards/index.json');
        if (!indexResponse.ok) {
            throw new Error('Could not load flashcard index');
        }

        const index = await indexResponse.json();
        const flashcardFiles = index.files || [];

        if (flashcardFiles.length === 0) {
            throw new Error('No flashcard files found in index');
        }

        // Fetch all flashcard files
        const fetchPromises = flashcardFiles.map(filename =>
            fetch(`flashcards/${filename}`)
                .then(response => {
                    if (!response.ok) {
                        console.warn(`Could not load ${filename}`);
                        return null;
                    }
                    return response.json();
                })
                .catch(err => {
                    console.warn(`Error loading ${filename}:`, err);
                    return null;
                })
        );

        const results = await Promise.all(fetchPromises);

        // Process each file's data
        results.forEach((data, index) => {
            if (!data) return;

            // Support different JSON formats
            if (Array.isArray(data)) {
                flashcards.push(...data);
            } else if (data.cards && Array.isArray(data.cards)) {
                flashcards.push(...data.cards);
            } else if (data.front && data.back) {
                flashcards.push(data);
            }
        });

        if (flashcards.length === 0) {
            throw new Error('No valid flashcards found');
        }

        // Shuffle flashcards for variety
        shuffleArray(flashcards);

        if (loadingMessage) {
            loadingMessage.textContent = `✓ Loaded ${flashcards.length} flashcards!`;
        }

        // Start the flashcard session
        setTimeout(() => {
            startFlashcardSession();
        }, 500);

    } catch (error) {
        console.error('Error loading flashcards:', error);
        if (loadingMessage) {
            loadingMessage.textContent = `Error: ${error.message}`;
            loadingMessage.style.color = '#dc3545';
        }
    }
}

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Start flashcard session
function startFlashcardSession() {
    currentCardIndex = 0;
    uploadSection.classList.add('hidden');
    cardSection.classList.remove('hidden');
    displayCard();
}

// Display current card
function displayCard() {
    const card = flashcards[currentCardIndex];

    // Reset flip state
    flashcard.classList.remove('flipped');

    // Set card content
    cardFrontContent.textContent = card.front || card.question || 'No content';
    cardBackContent.textContent = card.back || card.answer || 'No content';

    // Update progress
    cardProgress.textContent = `${currentCardIndex + 1} / ${flashcards.length}`;

    // Update button states
    prevBtn.disabled = currentCardIndex === 0;
    nextBtn.disabled = currentCardIndex === flashcards.length - 1;
}

// Flip card
function flipCard() {
    flashcard.classList.toggle('flipped');
}

// Navigate to previous card
function previousCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        displayCard();
    }
}

// Navigate to next card
function nextCard() {
    if (currentCardIndex < flashcards.length - 1) {
        currentCardIndex++;
        displayCard();
    }
}

// Reload page to reshuffle
function loadNewDeck() {
    location.reload();
}

