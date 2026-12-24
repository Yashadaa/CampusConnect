
document.addEventListener("DOMContentLoaded", function () {

    // HELPER: GET TODAY'S DATE
    function getTodayDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }


    // =================================
    // PERSONALIZED STUDY PLANNER
    // =================================

    const studyForm = document.getElementById("study-form");
    const sessionList = document.getElementById("study-session-list");

    if (studyForm && sessionList) {

        let studySessions = JSON.parse(
            localStorage.getItem("studySessions") || "[]"
        );

        let editingSessionId = null;

        const days = [
            "Monday", "Tuesday", "Wednesday",
            "Thursday", "Friday", "Saturday", "Sunday"
        ];

        function saveSessions() {
            localStorage.setItem("studySessions", JSON.stringify(studySessions));
        }

        function displaySessions() {
            sessionList.innerHTML = "";

            if (studySessions.length === 0) {
                sessionList.innerHTML =
                    '<p class="empty-planner">No study sessions added yet.</p>';
                return;
            }

            days.forEach(day => {
                const sessions = studySessions
                    .filter(s => s.day === day)
                    .sort((a, b) => a.time.localeCompare(b.time));

                if (!sessions.length) return;

                const heading = document.createElement("h4");
                heading.textContent = day;
                sessionList.appendChild(heading);

                sessions.forEach(session => {
                    const card = document.createElement("div");
                    card.style.cssText =
                        "background:#F4F6FA;padding:15px;border-radius:9px;margin-bottom:12px;";

                    const subject = document.createElement("h4");
                    subject.textContent = session.subject;

                    if (session.completed) {
                        subject.style.textDecoration = "line-through";
                    }

                    const details = document.createElement("p");
                    details.textContent =
                        session.time + " | " + session.duration + " minutes";

                    const complete = document.createElement("button");
                    complete.textContent = session.completed
                        ? "Completed ✓" : "Mark Complete";

                    complete.onclick = function () {
                        session.completed = !session.completed;
                        saveSessions();
                        displaySessions();
                    };

                    const edit = document.createElement("button");
                    edit.textContent = "Edit";

                    edit.onclick = function () {
                        document.getElementById("study-subject").value = session.subject;
                        document.getElementById("study-day").value = session.day;
                        document.getElementById("study-time").value = session.time;
                        document.getElementById("study-duration").value = session.duration;

                        editingSessionId = session.id;
                        studyForm.querySelector('[type="submit"]').textContent =
                            "Update Session";

                        studyForm.scrollIntoView({ behavior: "smooth" });
                    };

                    const remove = document.createElement("button");
                    remove.textContent = "Delete";

                    remove.onclick = function () {
                        studySessions = studySessions.filter(
                            s => s.id !== session.id
                        );
                        saveSessions();
                        displaySessions();
                    };

                    card.append(subject, details, complete, edit, remove);
                    sessionList.appendChild(card);
                });
            });
        }

        studyForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const subject = document.getElementById("study-subject").value.trim();
            const day = document.getElementById("study-day").value;
            const time = document.getElementById("study-time").value;
            const duration = Number(
                document.getElementById("study-duration").value
            );

            if (!subject || !day || !time || duration < 15) {
                alert("Please enter valid details.");
                return;
            }

            if (editingSessionId !== null) {
                const session = studySessions.find(
                    s => s.id === editingSessionId
                );

                if (session) {
                    session.subject = subject;
                    session.day = day;
                    session.time = time;
                    session.duration = duration;
                }

                editingSessionId = null;
                studyForm.querySelector('[type="submit"]').textContent =
                    "Add Study Session";

            } else {
                studySessions.push({
                    id: Date.now().toString(),
                    subject,
                    day,
                    time,
                    duration,
                    completed: false
                });
            }

            saveSessions();
            displaySessions();
            studyForm.reset();
        });

        displaySessions();
    }


    // =================================
    // SUBMISSION CALENDAR
    // =================================

    
    // =================================
    // SUBMISSION CALENDAR
    // =================================

    const calendarGrid = document.getElementById("calendar-grid");
    const calendarMonth = document.getElementById("calendar-month");
    const deadlineForm = document.getElementById("deadline-form");
    const deadlineList = document.getElementById("deadline-list");

    if (calendarGrid && calendarMonth && deadlineForm && deadlineList) {

        let currentDate = new Date();

        let deadlines = [];

        try {
            deadlines = JSON.parse(
                localStorage.getItem("submissionDeadlines") || "[]"
            );
        } catch (error) {
            deadlines = [];
        }

        function saveDeadlines() {
            localStorage.setItem(
                "submissionDeadlines",
                JSON.stringify(deadlines)
            );
        }

        // Read assignments and reminders directly from storage
        function getCalendarEvents() {

            let assignments = [];
            let reminders = [];

            try {
                assignments = JSON.parse(
                    localStorage.getItem("myAssignments") || "[]"
                );
            } catch (error) {}

            try {
                reminders = JSON.parse(
                    localStorage.getItem("campusReminders") || "[]"
                );
            } catch (error) {}

            const manualEvents = deadlines.map(item => ({
                id: item.id,
                title: item.title,
                subject: item.subject || "General",
                date: item.date,
                type: "deadline"
            }));

            const assignmentEvents = assignments
                .filter(item => !item.completed && item.due)
                .map(item => ({
                    id: item.id,
                    title: item.title,
                    subject: item.subject || "General",
                    date: item.due,
                    type: "assignment"
                }));

            const reminderEvents = reminders
                .filter(item => item.date)
                .map(item => ({
                    id: item.id,
                    title: item.title,
                    date: item.date,
                    time: item.time || "",
                    type: "reminder"
                }));

            return [
                ...manualEvents,
                ...assignmentEvents,
                ...reminderEvents
            ];
        }

        // Draw calendar
        function renderCalendar() {

            calendarGrid.innerHTML = "";

            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();

            calendarMonth.textContent = currentDate.toLocaleDateString(
                "en-IN",
                { month: "long", year: "numeric" }
            );

            const events = getCalendarEvents();

            const firstDay = new Date(year, month, 1).getDay();
            const totalDays = new Date(year, month + 1, 0).getDate();

            for (let i = 0; i < firstDay; i++) {
                const empty = document.createElement("div");
                empty.className = "calendar-date";
                calendarGrid.appendChild(empty);
            }

            for (let day = 1; day <= totalDays; day++) {

                const dateString =
                    year + "-" +
                    String(month + 1).padStart(2, "0") + "-" +
                    String(day).padStart(2, "0");

                const cell = document.createElement("div");
                cell.className = "calendar-date";

                const dayNumber = document.createElement("span");
                dayNumber.textContent = day;
                cell.appendChild(dayNumber);

                const dayEvents = events.filter(
                    event => event.date === dateString
                );

                if (dayEvents.some(e => e.type === "deadline")) {
                    cell.classList.add("has-deadline");
                }

                if (dayEvents.some(e => e.type === "assignment")) {
                    cell.classList.add("has-assignment");
                }

                if (dayEvents.some(e => e.type === "reminder")) {
                    cell.classList.add("has-reminder");
                }

                if (dayEvents.length > 0) {

                    const dots = document.createElement("div");
                    dots.className = "calendar-event-dots";

                    ["deadline", "assignment", "reminder"].forEach(type => {

                        if (dayEvents.some(e => e.type === type)) {
                            const dot = document.createElement("span");
                            dot.className = "event-dot " + type + "-dot";
                            dots.appendChild(dot);
                        }

                    });

                    cell.appendChild(dots);

                    cell.title = dayEvents.map(
                        e => e.title + " (" + e.type + ")"
                    ).join(", ");
                }

                if (dateString === getTodayDate()) {
                    cell.classList.add("today");
                }

                calendarGrid.appendChild(cell);
            }
        }

        // Display all upcoming events together
        function displayDeadlines() {

            deadlineList.innerHTML = "";

            const upcoming = getCalendarEvents()
                .filter(event => event.date >= getTodayDate())
                .sort((a, b) => {
                    const dateCompare = a.date.localeCompare(b.date);
                    if (dateCompare !== 0) return dateCompare;
                    return (a.time || "").localeCompare(b.time || "");
                });

            if (upcoming.length === 0) {
                deadlineList.innerHTML =
                    "<p>No upcoming deadlines or reminders!</p>";
                return;
            }

            upcoming.forEach(event => {

                const card = document.createElement("div");
                card.className = "calendar-event-card " + event.type;

                const typeLabel = document.createElement("span");
                typeLabel.className = "calendar-event-label";
                
                if (event.type === "deadline") {
                    typeLabel.textContent = "SUBMISSION DEADLINE";
                } else if (event.type === "assignment") {
                    typeLabel.textContent = "ASSIGNMENT";
                } else {
                    typeLabel.textContent = "REMINDER";
                }

                const title = document.createElement("h4");
                title.textContent = event.title;

                const details = document.createElement("p");

                if (event.type === "reminder") {
                    details.textContent =
                        "📅 " + event.date +
                        (event.time ? "  ⏰ " + event.time : "");
                } else {
                    details.textContent =
                        (event.subject || "General") +
                        " | Due: " + event.date;
                }

                card.append(typeLabel, title, details);

                // Only manually added deadlines can be deleted here.
                // Assignments and reminders are managed on their own pages.
                if (event.type === "deadline") {

                    const remove = document.createElement("button");
                    remove.textContent = "Delete";
                    remove.className = "deadline-delete-btn";

                    remove.onclick = function () {

                        deadlines = deadlines.filter(
                            item => item.id !== event.id
                        );

                        saveDeadlines();
                        renderCalendar();
                        displayDeadlines();
                    };

                    card.appendChild(remove);
                }

                deadlineList.appendChild(card);
            });
        }

        const previousButton = document.getElementById("prev-month");
        const nextButton = document.getElementById("next-month");

        if (previousButton) {
            previousButton.addEventListener("click", function () {
                currentDate.setMonth(currentDate.getMonth() - 1);
                renderCalendar();
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                currentDate.setMonth(currentDate.getMonth() + 1);
                renderCalendar();
            });
        }

        deadlineForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const subjectInput =
                document.getElementById("deadline-subject");

            const subject = subjectInput
                ? subjectInput.value.trim()
                : "General";

            const title = document.getElementById(
                "deadline-title"
            ).value.trim();

            const date = document.getElementById(
                "deadline-date"
            ).value;

            if (!title || !date) {
                alert("Please fill in all deadline details.");
                return;
            }

            if (date < getTodayDate()) {
                alert("Please choose today or a future date.");
                return;
            }

            deadlines.push({
                id: Date.now().toString(),
                subject,
                title,
                date
            });

            saveDeadlines();
            deadlineForm.reset();

            currentDate = new Date(
                Number(date.slice(0, 4)),
                Number(date.slice(5, 7)) - 1,
                1
            );

            renderCalendar();
            displayDeadlines();

            alert("Submission deadline added!");
        });

        renderCalendar();
        displayDeadlines();
    }



    // =================================
    // ASSIGNMENT MANAGER
    // =================================

    const assignmentForm = document.getElementById("assignment-form");
    const assignmentList = document.getElementById("assignment-list");

    if (assignmentForm && assignmentList) {

        let assignments = [];

        try {
            assignments = JSON.parse(
                localStorage.getItem("myAssignments") || "[]"
            );
        } catch (error) {
            assignments = [];
        }

        function saveAssignments() {
            localStorage.setItem(
                "myAssignments",
                JSON.stringify(assignments)
            );
        }

        function displayAssignments() {
            assignmentList.innerHTML = "";

            if (assignments.length === 0) {
                assignmentList.innerHTML =
                    '<p class="empty-planner">No assignments added yet.</p>';
                return;
            }

            assignments.forEach(function (assignment) {

                const card = document.createElement("div");
                card.style.cssText =
                    "background:#F4F6FA;padding:15px;border-radius:9px;margin-bottom:12px;";

                const title = document.createElement("h4");
                title.textContent = assignment.title;

                const subject = document.createElement("p");
                subject.textContent = "Subject: " + assignment.subject;

                const due = document.createElement("p");
                due.textContent = "Due date: " + assignment.due;

                const status = document.createElement("p");
                status.textContent = assignment.completed
                    ? "Status: Completed ✓"
                    : "Status: Pending";

                const completeButton = document.createElement("button");
                completeButton.textContent = assignment.completed
                    ? "Mark Pending"
                    : "Mark Complete";

                completeButton.style.cssText =
                    "margin:10px 8px 0 0;padding:7px 10px;border:0;border-radius:6px;cursor:pointer;background:#DCEEF1;color:#176477;";

                completeButton.onclick = function () {
                    assignment.completed = !assignment.completed;
                    saveAssignments();
                    displayAssignments();
                };

                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";

                deleteButton.style.cssText =
                    "padding:7px 10px;border:0;border-radius:6px;cursor:pointer;background:#FCE8E8;color:#B42318;";

                deleteButton.onclick = function () {
                    assignments = assignments.filter(
                        item => item.id !== assignment.id
                    );

                    saveAssignments();
                    displayAssignments();
                };

                card.append(
                    title, subject, due, status,
                    completeButton, deleteButton
                );

                assignmentList.appendChild(card);
            });
        }

        assignmentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const subject = document.getElementById(
                "assignment-subject"
            ).value.trim();

            const title = document.getElementById(
                "assignment-title"
            ).value.trim();

            // Supports both versions of the date field ID.
            const dueInput =
                document.getElementById("assignment-due") ||
                document.getElementById("assignment-date");

            const due = dueInput ? dueInput.value : "";

            if (!subject || !title || !due) {
                alert("Please fill in all fields.");
                return;
            }

            if (due < getTodayDate()) {
                alert("Please choose today or a future date.");
                return;
            }

            assignments.push({
                id: Date.now().toString(),
                subject,
                title,
                due,
                completed: false
            });

            saveAssignments();
            displayAssignments();
            assignmentForm.reset();

            alert("Assignment added successfully!");
        });

        displayAssignments();
    }


    
/* =================================
   STUDY MATERIALS
================================= */

const materialForm = document.getElementById("material-form");
const materialList = document.getElementById("material-list");

if (materialForm && materialList) {

    const titleInput = document.getElementById("material-title");
    const subjectInput = document.getElementById("material-subject");
    const fileInput = document.getElementById("material-file");
    const linkInput = document.getElementById("material-link");

    // IndexedDB for uploaded files
    function openMaterialsDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open("TrackLockMaterialsDB", 1);

            request.onupgradeneeded = function () {
                const db = request.result;

                if (!db.objectStoreNames.contains("files")) {
                    db.createObjectStore("files", { keyPath: "id" });
                }
            };

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function saveFileMaterial(material) {
        const db = await openMaterialsDB();

        return new Promise((resolve, reject) => {
            const transaction = db.transaction("files", "readwrite");
            transaction.objectStore("files").put(material);

            transaction.oncomplete = () => {
                db.close();
                resolve();
            };

            transaction.onerror = () => reject(transaction.error);
        });
    }

    async function getFileMaterials() {
        const db = await openMaterialsDB();

        return new Promise((resolve, reject) => {
            const request = db.transaction("files")
                .objectStore("files").getAll();

            request.onsuccess = () => {
                db.close();
                resolve(request.result);
            };

            request.onerror = () => reject(request.error);
        });
    }

    async function deleteFileMaterial(id) {
        const db = await openMaterialsDB();

        return new Promise((resolve, reject) => {
            const transaction = db.transaction("files", "readwrite");
            transaction.objectStore("files").delete(id);

            transaction.oncomplete = () => {
                db.close();
                resolve();
            };

            transaction.onerror = () => reject(transaction.error);
        });
    }

    // Get old URL materials from localStorage
    function getLinkMaterials() {
        return JSON.parse(localStorage.getItem("studyMaterials")) || [];
    }

    // Display materials
    async function displayMaterials() {
        materialList.innerHTML = "";

        const linkMaterials = getLinkMaterials();
        const fileMaterials = await getFileMaterials();

        function createMaterialCard(material, isFile) {
            const card = document.createElement("div");
            card.className = "material-card";

            const heading = document.createElement("h3");
            heading.textContent = material.title || "Untitled Material";

            const subject = document.createElement("p");
            subject.textContent = "Subject: " + (material.subject || "Not specified");

            card.appendChild(heading);
            card.appendChild(subject);

            if (isFile && material.fileBlob) {
                const viewButton = document.createElement("button");
                viewButton.textContent = "View File";

                viewButton.onclick = function () {
                    const fileURL = URL.createObjectURL(material.fileBlob);
                    window.open(fileURL, "_blank");
                };

                card.appendChild(viewButton);
            }

            if (material.link) {
                const link = document.createElement("a");
                link.href = material.link;
                link.textContent = "Open Resource";
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                card.appendChild(link);
            }

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.onclick = async function () {
                if (!confirm("Delete this material?")) return;

                if (isFile) {
                    await deleteFileMaterial(material.id);
                } else {
                    const updated = getLinkMaterials()
                        .filter(item => item.id !== material.id);

                    localStorage.setItem("studyMaterials", JSON.stringify(updated));
                }

                displayMaterials();
            };

            card.appendChild(deleteButton);
            materialList.appendChild(card);
        }

        linkMaterials.forEach(item => createMaterialCard(item, false));
        fileMaterials.forEach(item => createMaterialCard(item, true));

        if (linkMaterials.length === 0 && fileMaterials.length === 0) {
            materialList.textContent = "No materials added yet.";
        }
    }

    // Add material
    materialForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const title = titleInput.value.trim();
        const subject = subjectInput.value.trim();
        const file = fileInput.files[0];
        const link = linkInput.value.trim();

        const id = Date.now().toString();

        try {
            if (file) {
                const material = {
                    id,
                    title,
                    subject,
                    fileName: file.name,
                    fileBlob: file,
                    link
                };

                await saveFileMaterial(material);

            } else {
                const materials = getLinkMaterials();

                materials.push({
                    id,
                    title,
                    subject,
                    link
                });

                localStorage.setItem("studyMaterials", JSON.stringify(materials));
            }

                       materialForm.reset();
            await displayMaterials();

        } catch (error) {
            alert("Could not save the material. Please try again.");
            console.error(error);
        }
    });

    displayMaterials();
}

});