let questions = [
    {
        question: "How many types of lists are there?",
        answer: "3"
    },
    {
        question: "Who provides structure to the browser?",
        answer: "HTML"
    },
    {
        question: "how many types of CSS are there?",
        answer: "3"
    },
    {
        question: "CSS symbol for ID selector?",
        answer: "#"
    },
    {
        question: "Array method to add an element at the end?",
        answer: "push()"
    }
];

let score = 0;

for (let i = 0; i < questions.length; i++) {

    let userAnswer = prompt(questions[i].question);

    if (userAnswer !== null &&
        userAnswer.toLowerCase().trim() === questions[i].answer) {

        alert("Correct Answer!");
        score++;

    } else {
        alert("Wrong Answer! Correct answer: " + questions[i].answer);
    }
}

alert("Quiz Completed!\nYour Score: " + score + "/" + questions.length);
