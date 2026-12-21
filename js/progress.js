
document.addEventListener("DOMContentLoaded", function () {

    const sessionsElement = document.getElementById("completed-sessions");
    const assignmentsElement = document.getElementById("completed-assignments");
    const overallElement = document.getElementById("overall-progress");
    const progressFill = document.getElementById("progress-fill");

    if (!sessionsElement || !assignmentsElement || !overallElement || !progressFill) {
        return;
    }

    function getSavedData(key) {
        try {
            return JSON.parse(localStorage.getItem(key) || "[]");
        } catch (error) {
            return [];
        }
    }

    function updateProgress() {
        const sessions = getSavedData("studySessions");
        const assignments = getSavedData("myAssignments");

        const completedSessions = sessions.filter(item => item.completed).length;
        const completedAssignments = assignments.filter(item => item.completed).length;

        const totalItems = sessions.length + assignments.length;
        const completedItems = completedSessions + completedAssignments;

        const percentage = totalItems === 0
            ? 0
            : Math.round((completedItems / totalItems) * 100);

        sessionsElement.textContent = completedSessions;
        assignmentsElement.textContent = completedAssignments;
        overallElement.textContent = percentage + "%";
        progressFill.style.width = percentage + "%";
    }

    updateProgress();

    // Update when study sessions or assignments change on the page.
    const observer = new MutationObserver(updateProgress);

    ["study-session-list", "assignment-list"].forEach(id => {
        const element = document.getElementById(id);

        if (element) {
            observer.observe(element, {
                childList: true,
                subtree: true,
                characterData: true
            });
        }
    });

});
