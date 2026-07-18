document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        { question: "скількі всього пород у тюленів", answers: ["1000", "23", "33", "9"], correct: 2 },
        { question: "чи є вимерший вид у тюленів", answers: ["ні", "так", "був але вернувся", "тюлень"], correct: 1 },
        { question: "Яка головна зовнішня відмінність між справжніми тюленями та вухатими?", answers: ["Бивні", "Середовище", "Шерсть", "Вушні раковини"], correct: 3 },
        { question: "Як справжні тюлені рухаються по суші?", answers: ["Бігають", "Плазують на животі", "Стрибають", "Літають"], correct: 1 },
        { question: "Який тюлень пірнає найглибше?", answers: ["всі", "немає такого", "тюлень монах", "Південний морський слон"], correct: 3 },
        { question: "Навіщо тюленям довгі вуса (вібриси)?", answers: ["Прикраса", "Пробивати лід", "Шукати рибу", "Відлякувати хижаків"], correct: 2 },
        { question: "що їдять тюлені", answers: ["рибу", "водорослі", "слонів", "людей"], correct: 0 },
        { question: "Як тюлені сплять у відкритому морі?", answers: ["Одна півкуля мозку", "як риби", "не сплять", "кайфують"], correct: 0 },
        { question: "який самий популярний вид тюленів", answers: ["всі", "Тюлень звичайний", "тюлень монах", "людина"], correct: 1 },
        { question: "На кого схожий тюлень, коли котиться по льоду?", answers: ["На кабачкову ікру", "на тюленя", "на рибу", "на какашку"], correct: 0 },
        { question: "Головний девіз тюленя?", answers: ["24/7", "ляж полеж ще полеж", "спортзал", "фітнес"], correct: 1 },
        { question: "Чому дитинчат звуть «більками»?", answers: ["Біла риба", "Звуки", "Біле хутро", "Прізвище Білек"], correct: 2 },
        { question: "Який вид тюленів повністю вимер у XX столітті?", answers: ["кільчаста нерпа", "Гавайський монах", "Гавайський монах", "Карибський тюлень-монах"], correct: 3 },
        { question: "Що стається з ніздрями під водою?", answers: ["Закриваються", "Відкриті", "Затикає ластами", "Закриваються на глибині"], correct: 0 }
    ];
    
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const sealContainer = document.querySelector('.seal-container');
    const wrongIcon = document.querySelector('#wrong-icon');
    const warningIcon = document.querySelector('#warning-icon');
    const sealImage = document.querySelector('#seal-image');
    let questionIndex = 0, score = 0, timer = 15, interval;

    function showQuestion(q) {
        clearInterval(interval);
        startTimer();
        document.querySelector('#score-display').innerText = `Бали: ${score}`;
        document.querySelector('#question-text').innerText = q.question;
        const answersContainer = document.querySelector('#answers-container');
        answersContainer.innerHTML = '';
        q.answers.forEach((ans, i) => {
            const btn = document.createElement('button');
            btn.innerText = ans;
            btn.classList.add('answer-btn');
            btn.addEventListener('click', () => checkAnswer(btn, i));
            answersContainer.appendChild(btn);
        });
    }

    function startTimer() {
        timer = 15;
        warningIcon.classList.add('hide');
        interval = setInterval(() => {
            timer--;
            document.querySelector('#timer').innerText = `Час: ${timer}`;
            if (timer <= 5) warningIcon.classList.remove('hide');
            if (timer <= 0) { clearInterval(interval); nextQuestion(); }
        }, 1000);
    }

    function checkAnswer(btn, i) {
        clearInterval(interval);
        warningIcon.classList.add('hide');
        if (i === questions[questionIndex].correct) {
            score++;
            btn.classList.add('correct');
            sealImage.classList.add('rotate-360');
        } else {
            btn.classList.add('wrong');
            wrongIcon.classList.remove('hide');
            document.querySelectorAll('.answer-btn')[questions[questionIndex].correct].classList.add('correct');
        }
        document.querySelectorAll('.answer-btn').forEach(b => b.disabled = true);
        setTimeout(nextQuestion, 1000);
    }

    function nextQuestion() {
        sealImage.classList.remove('rotate-360');
        wrongIcon.classList.add('hide');
        questionIndex++;
        if (questionIndex < questions.length) showQuestion(questions[questionIndex]);
        else showResult();
    }

    function showResult() {
        sealContainer.style.display = 'none';
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        document.querySelector('.result-text').innerText = `Твій результат: ${score}/${questions.length}`;
    }

    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        sealContainer.style.display = 'flex';
        questionIndex = 0; score = 0;
        showQuestion(questions[0]);
    }

    document.querySelector('#start-btn').addEventListener('click', startGame);
    document.querySelector('#restart-btn').addEventListener('click', startGame);
});
