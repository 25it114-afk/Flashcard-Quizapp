let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used for styling web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript adds interactivity to websites."
    }
];

let currentIndex = 0;

function displayCard() {
    document.getElementById("question").textContent =
        flashcards[currentIndex].question;

    document.getElementById("answer").textContent =
        flashcards[currentIndex].answer;

    document.getElementById("answer").classList.add("hidden");
}

function showAnswer() {
    document.getElementById("answer").classList.remove("hidden");
}

function nextCard() {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
}

function previousCard() {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
}

function addCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question && answer) {
        flashcards.push({ question, answer });

        document.getElementById("newQuestion").value = "";
        document.getElementById("newAnswer").value = "";

        alert("Flashcard Added!");
    }
}

function editCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question && answer) {
        flashcards[currentIndex] = { question, answer };
        displayCard();

        alert("Flashcard Updated!");
    }
}

function deleteCard() {
    if (flashcards.length > 1) {
        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = flashcards.length - 1;
        }

        displayCard();

        alert("Flashcard Deleted!");
    } else {
        alert("At least one flashcard must remain.");
    }
}

displayCard();