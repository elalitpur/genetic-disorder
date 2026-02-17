function checkQuiz() {
    const form = document.getElementById('quiz-form');
    const result = document.getElementById('result');
    let score = 0;

    // Correct answers
    const answers = {
        q1: 'b', // Genes are parts of DNA
        q2: 'a', // Humans have 23 pairs of chromosomes
        q3: 'c', // Meiosis is for making reproductive cells
        q4: 'b', // Down syndrome is caused by extra chromosome
        q5: 'a'  // Genetic counseling helps in prevention
    };

    const formData = new FormData(form);
    for (let [key, value] of formData.entries()) {
        if (answers[key] === value) {
            score++;
        }
    }

    result.innerHTML = `You scored ${score} out of 5! Great job learning about genetic disorders.`;
}