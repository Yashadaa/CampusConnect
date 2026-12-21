
document.addEventListener("DOMContentLoaded", function () {

    const chatForm = document.getElementById("ai-chat-form");
    const userInput = document.getElementById("ai-user-input");
    const chatMessages = document.getElementById("ai-chat-messages");

    if (!chatForm || !userInput || !chatMessages) return;

    function addMessage(message, className) {
        const messageDiv = document.createElement("div");
        messageDiv.className = "ai-message " + className;
        messageDiv.textContent = message;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getAnswer(question) {
        const q = question.toLowerCase();

        if (q.includes("variable")) {
            return "A variable is a named storage location used to store data. Example in Python: age = 18";
        }

        if (q.includes("loop")) {
            return "A loop repeats a block of code. Common types are for loops and while loops.";
        }

        if (q.includes("function")) {
            return "A function is a reusable block of code that performs a specific task.";
        }

        if (q.includes("python")) {
            return "Python is a beginner-friendly, high-level programming language used in web development, automation, AI and data science.";
        }

        if (q.includes("html")) {
            return "HTML stands for HyperText Markup Language. It provides the structure of a web page.";
        }

        if (q.includes("css")) {
            return "CSS stands for Cascading Style Sheets. It controls the appearance and design of web pages.";
        }

        if (q.includes("javascript")) {
            return "JavaScript is a programming language that makes websites interactive.";
        }

        if (q.includes("database")) {
            return "A database is an organised collection of data. SQL is commonly used to manage relational databases.";
        }

        if (q.includes("cloud")) {
            return "Cloud computing means using computing services like servers, storage and databases over the internet.";
        }

        if (q.includes("devops")) {
            return "DevOps combines development and IT operations. It focuses on automation, collaboration and faster software delivery.";
        }

        if (q.includes("network")) {
            return "A computer network connects devices so they can communicate and share information.";
        }

        if (q.includes("hello") || q.includes("hi")) {
            return "Hello! 👋 What Computer Science topic would you like to learn today?";
        }

        return "I'm still learning! I don't have an answer for that topic yet. Try asking about Python, HTML, CSS, JavaScript, databases, cloud computing or DevOps.";
    }

    chatForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const question = userInput.value.trim();

        if (!question) return;

        addMessage(question, "user-message");

        const answer = getAnswer(question);

        setTimeout(function () {
            addMessage(answer, "bot-message");
        }, 400);

        userInput.value = "";
    });

});
