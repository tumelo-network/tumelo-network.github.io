document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. WEBSITE SCROLL ANIMATIONS
    // =====================================

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll(
            "section, .project-card, .about-content, " +
            ".certificate-card, .skill-card, " +
            ".contact-content, .section-heading"
        ).forEach((element) => {
            element.classList.add("hidden", "reveal");
            observer.observe(element);
        });
    }

    // =====================================
    // 2. NETWORK TROUBLESHOOTING QUIZ
    // =====================================

    const networkQuestions = [
        {
            question: "Which command displays IP interface information?",
            answers: [
                "show running-config",
                "show ip interface brief",
                "copy startup-config"
            ],
            correct: 1,
            explanation: "This command displays interface IP addresses and status."
        },
        {
            question: "Which protocol is used by ping?",
            answers: ["FTP", "HTTP", "ICMP"],
            correct: 2,
            explanation: "ICMP is used by ping to test connectivity."
        },
        {
            question: "What is the default Class C subnet mask?",
            answers: [
                "255.0.0.0",
                "255.255.0.0",
                "255.255.255.0"
            ],
            correct: 2,
            explanation: "The traditional Class C mask is 255.255.255.0."
        },
        {
            question: "Which routing protocol is link-state?",
            answers: ["RIP", "OSPF", "FTP"],
            correct: 1,
            explanation: "OSPF is a link-state routing protocol."
        },
        {
            question: "What does VLAN stand for?",
            answers: [
                "Virtual Local Area Network",
                "Variable Link Access Network",
                "Virtual Long Area Node"
            ],
            correct: 0,
            explanation: "VLAN means Virtual Local Area Network."
        }
    ];

    let questionIndex = 0;
    let quizScore = 0;
    let answered = false;

    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const feedbackElement = document.getElementById("feedback");
    const scoreElement = document.getElementById("score");
    const nextButton = document.getElementById("next-question");

    function loadQuestion() {
        if (!questionElement || !answersElement ||
            !feedbackElement || !nextButton) return;

        const q = networkQuestions[questionIndex];

        questionElement.textContent = q.question;
        answersElement.innerHTML = "";
        feedbackElement.textContent = "";
        nextButton.disabled = true;
        nextButton.textContent = "Next Question";
        nextButton.onclick = nextQuestion;

        answered = false;

        q.answers.forEach((answer, index) => {
            const button = document.createElement("button");
            button.className = "answer-btn";
            button.textContent = answer;

            button.onclick = () => checkAnswer(index);

            answersElement.appendChild(button);
        });
    }

    function checkAnswer(selectedIndex) {
        if (answered) return;

        answered = true;

        const q = networkQuestions[questionIndex];

        answersElement.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });

        if (selectedIndex === q.correct) {
            quizScore++;
            feedbackElement.textContent = "Correct! " + q.explanation;
        } else {
            feedbackElement.textContent = "Incorrect. " + q.explanation;
        }

        scoreElement.textContent =
            "Score: " + quizScore + " / " + (questionIndex + 1);

        nextButton.disabled = false;
    }

    function nextQuestion() {
        if (!answered) return;

        questionIndex++;

        if (questionIndex >= networkQuestions.length) {
            questionElement.textContent = "Quiz completed! Well done!";
            answersElement.innerHTML = "";

            feedbackElement.textContent =
                "Your final score: " + quizScore +
                " out of " + networkQuestions.length;

            scoreElement.textContent = "Final Score";

            nextButton.textContent = "Try Again";
            nextButton.onclick = restartQuiz;
            return;
        }

        loadQuestion();
    }

    function restartQuiz() {
        questionIndex = 0;
        quizScore = 0;
        scoreElement.textContent = "Score: 0";
        loadQuestion();
    }

    loadQuestion();

    // =====================================
    // 3. JOB APPLICATION TRACKER
    // =====================================

    const STORAGE_KEY = "tumeloApplications";

    let applications = [];

    try {
        applications = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(applications)) {
            applications = [];
        }
    } catch (error) {
        applications = [];
    }

    function saveApplications() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(applications)
            );
            return true;
        } catch (error) {
            alert("Could not save applications in this browser.");
            return false;
        }
    }

    // =====================================
    // 4. CAREER DASHBOARD
    // =====================================

    function updateCareerDashboard() {
        const total = applications.length;

        const interviews = applications.filter(
            app => app.status === "Interview"
        ).length;

        const successful = applications.filter(
            app => app.status === "Successful"
        ).length;

        const totalElement =
            document.getElementById("total-applications");

        const interviewElement =
            document.getElementById("total-interviews");

        const successfulElement =
            document.getElementById("total-successful");

        if (totalElement) totalElement.textContent = total;
        if (interviewElement) interviewElement.textContent = interviews;
        if (successfulElement) successfulElement.textContent = successful;
    }

    // =====================================
    // 5. DISPLAY APPLICATIONS
    // =====================================

    function displayApplications() {
        const list = document.getElementById("application-list");
        const count = document.getElementById("application-count");

        if (!list) return;

        list.innerHTML = "";

        applications.forEach((app, index) => {
            const item = document.createElement("div");
            item.className = "application-item";

            const details = document.createElement("p");
            details.textContent = app.company + " | " + app.position;

            const date = document.createElement("p");
            date.textContent = "Date: " + app.date;

            const status = document.createElement("p");
            status.textContent = "Status: " + app.status;

            const remove = document.createElement("button");
            remove.textContent = "Delete";

            remove.onclick = function () {
                if (confirm("Delete this application?")) {
                    applications.splice(index, 1);
                    saveApplications();
                    displayApplications();
                }
            };

            item.append(details, date, status, remove);
            list.appendChild(item);
        });

        if (count) {
            count.textContent =
                "Total Applications: " + applications.length;
        }

        updateCareerDashboard();
    }

    // =====================================
    // 6. ADD NEW APPLICATION
    // =====================================

    function addApplication() {
        const company = document.getElementById("company");
        const position = document.getElementById("position");
        const date = document.getElementById("application-date");
        const status = document.getElementById("application-status");

        if (!company || !position || !date || !status) return;

        if (!company.value.trim() ||
            !position.value.trim() ||
            !date.value) {
            alert("Please complete all application details.");
            return;
        }

        applications.push({
            company: company.value.trim(),
            position: position.value.trim(),
            date: date.value,
            status: status.value
        });

        if (!saveApplications()) {
            applications.pop();
            return;
        }

        displayApplications();

        company.value = "";
        position.value = "";
        date.value = "";
    }

    // Make the function available to the HTML button
    window.addApplication = addApplication;

    // Load saved applications and dashboard
    displayApplications();

});