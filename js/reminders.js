
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("reminder-form");
    const titleInput = document.getElementById("reminder-title");
    const dateInput = document.getElementById("reminder-date");
    const timeInput = document.getElementById("reminder-time");
    const reminderList = document.getElementById("reminder-list");

    if (!form || !reminderList) return;

    let reminders = JSON.parse(localStorage.getItem("campusReminders")) || [];

    function saveReminders() {
        localStorage.setItem("campusReminders", JSON.stringify(reminders));
    }

    function displayReminders() {
        reminderList.innerHTML = "";

        if (reminders.length === 0) {
            reminderList.innerHTML =
                '<p class="empty-planner">No reminders added yet.</p>';
            return;
        }

        reminders.sort((a, b) =>
            (a.date + a.time).localeCompare(b.date + b.time)
        );

        reminders.forEach(function (reminder, index) {
            const item = document.createElement("div");
            item.className = "reminder-item";

            const details = document.createElement("div");

            const heading = document.createElement("h4");
            heading.textContent = reminder.title;

            const date = document.createElement("p");
            date.textContent = "📅 " + reminder.date + "  ⏰ " + reminder.time;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.className = "reminder-delete-btn";

            deleteButton.addEventListener("click", function () {
                reminders.splice(index, 1);
                saveReminders();
                displayReminders();
            });

            details.appendChild(heading);
            details.appendChild(date);

            item.appendChild(details);
            item.appendChild(deleteButton);

            reminderList.appendChild(item);
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        reminders.push({
            title: titleInput.value.trim(),
            date: dateInput.value,
            time: timeInput.value
        });

        saveReminders();
        displayReminders();

        form.reset();
        alert("Reminder added successfully!");
    });

    displayReminders();

});
