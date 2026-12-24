
document.addEventListener("DOMContentLoaded", function () {

    const sendBtn = document.getElementById("send-btn");
    const userInput = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const clearBtn = document.getElementById("clear-btn");

    if (!sendBtn || !userInput || !chatBox) return;

    function addMessage(message, className) {
        const messageDiv = document.createElement("div");
        messageDiv.className = className;
        messageDiv.textContent = message;

        chatBox.appendChild(messageDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getAnswer(question) {
        const q = question.toLowerCase();

        if (q.includes("variable")) {
            return "A variable is a named storage location used to store data. Example: age = 18";
        }

        if (q.includes("loop")) {
            return "A loop repeats a block of code. Common types are for loops and while loops.";
        }

        if (q.includes("function")) {
            return "A function is a reusable block of code that performs a specific task.";
        }

        if (q.includes("python")) {
            return "Python is a beginner-friendly programming language used in web development, automation, AI and data science.";
        }

        if (q.includes("html")) {
            return "HTML stands for HyperText Markup Language. It provides the structure of a webpage.";
        }

        if (q.includes("css")) {
            return "CSS controls the appearance and design of webpages.";
        }

        if (q.includes("javascript")) {
            return "JavaScript makes websites interactive.";
        }

        if (q.includes("database")) {
            return "A database is an organised collection of data.";
        }

        if (q.includes("cloud")) {
            return "Cloud computing means using computing services like servers and storage over the internet.";
        }

        if (q.includes("devops")) {
            return "DevOps combines software development and IT operations.";
        }

        if (q.includes("network")) {
            return "A computer network connects devices so they can communicate and share information.";
        }

        if (q.includes("hello") || q.includes("hi")) {
            return "Hello! 👋 What Computer Science topic would you like to learn today?";
        }

        return "I'm still learning! Try asking about Python, HTML, CSS, JavaScript, databases, cloud computing or DevOps.";
    }

    function sendMessage() {
        const question = userInput.value.trim();

        if (!question) return;

        addMessage(question, "user-message");

        const answer = getAnswer(question);

        setTimeout(function () {
            addMessage(answer, "bot-message");
        }, 400);

        userInput.value = "";
    }

    sendBtn.addEventListener("click", sendMessage);

    userInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            chatBox.innerHTML = "";

            addMessage(
                "Hi! I'm your TrackLock Study Assistant. Ask me a Computer Science question!",
                "bot-message"
            );
        });
    }

});
