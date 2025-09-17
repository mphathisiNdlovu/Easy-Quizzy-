const questions = {
    math: [
        { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
        { question: "What is 5 * 6?", options: ["30", "25", "20", "15"], answer: "30" },
        { question: "What is 10 - 4?", options: ["6", "5", "4", "3"], answer: "6" },
        { question: "What is 12 / 4?", options: ["2", "3", "4", "5"], answer: "3" },
        { question: "What is 9 + 10?", options: ["19", "20", "21", "18"], answer: "19" },
        { question: "What is 15 - 7?", options: ["8", "7", "6", "5"], answer: "8" }
    ],
    science: [
        { question: "What is H2O?", options: ["Oxygen", "Water", "Hydrogen", "Helium"], answer: "Water" },
        { question: "What planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
        { question: "What is the chemical symbol for gold?", options: ["Au", "Ag", "Pb", "Fe"], answer: "Au" },
        { question: "What gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide" },
        { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"], answer: "Mitochondria" },
        { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "400,000 km/s", "500,000 km/s"], answer: "300,000 km/s" }
    ],
    history: [
        { question: "Who was the first president of the USA?", options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], answer: "George Washington" },
        { question: "What year did World War II end?", options: ["1945", "1944", "1943", "1942"], answer: "1945" },
        { question: "Who discovered America?", options: ["Christopher Columbus", "Ferdinand Magellan", "Marco Polo", "Leif Erikson"], answer: "Christopher Columbus" },
        { question: "What was the ancient Egyptian writing system called?", options: ["Cuneiform", "Hieroglyphics", "Latin", "Greek"], answer: "Hieroglyphics" },
        { question: "Who was known as the Iron Lady?", options: ["Margaret Thatcher", "Angela Merkel", "Indira Gandhi", "Golda Meir"], answer: "Margaret Thatcher" },
        { question: "What was the name of the ship that sank in 1912?", options: ["Lusitania", "Titanic", "Britannic", "Olympic"], answer: "Titanic" }
    ],
    geography: [
        { question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: "Paris" },
        { question: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
        { question: "What country is known as the Land of the Rising Sun?", options: ["China", "Japan", "Thailand", "South Korea"], answer: "Japan" },
        { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
        { question: "Which continent is known as the Dark Continent?", options: ["Asia", "Africa", "Australia", "South America"], answer: "Africa" },
        { question: "What is the smallest country in the world?", options: ["Monaco", "Nauru", "Vatican City", "San Marino"], answer: "Vatican City" }
    ]
};

let currentTopic = '' ;
let currentQuestionIndex = 0;
let score = 0;

function startQuiz(topic) {
    currentTopic = topic
        currentQuestionIndex = 0;
    score = 0;
    document.getElementById('topic-selection').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    displayQuestion();
}

function displayQuestion() {
    const questionData = questions[currentTopic][currentQuestionIndex];
    document.getElementById('question').innerText = questionData.question;
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    questionData.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.onclick = () => checkAnswer(option);
        optionsContainer.appendChild(button);
    });

    document.getElementById('next').style.display = 'none';
}

function checkAnswer(selectedOption) {
    const questionData = questions[currentTopic][currentQuestionIndex];
    if (selectedOption === questionData.answer) {
        score++;
    }
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions[currentTopic].length) {
        document.getElementById('next').style.display = 'block';
        document.getElementById('question').innerText = "You selected: " + selectedOption + ". Click 'Next' for the next question.";
    } else {
        showResult();
    }
}

function nextQuestion() {
    displayQuestion();
}

function showResult() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    document.getElementById('score').innerText = `${score} out of ${questions[currentTopic].length}`;
}

function restartQuiz() {
    document.getElementById('result').style.display = 'none';
    document.getElementById('topic-selection').style.display = 'block';
}

