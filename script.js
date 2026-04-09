// Activity Data (Subjects)
let activities = [
    { id: 1, name: "Mathematics Practice", completed: false },
    { id: 2, name: "Computer Science Coding", completed: false },
    { id: 3, name: "Accounting Revision", completed: false },
    { id: 4, name: "English Reading", completed: false },
    { id: 5, name: "Science Study", completed: false }
];

// Get elements
const list = document.getElementById("activityList");
const progress = document.getElementById("progress");

// Render Activities
function renderActivities() {
    list.innerHTML = "";

    activities.forEach(activity => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = activity.name;

        if (activity.completed) {
            span.classList.add("completed");
        }

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = activity.completed;

        checkbox.addEventListener("change", () => {
            activity.completed = checkbox.checked;
            updateProgress();
            renderActivities();
        });

        li.appendChild(span);
        li.appendChild(checkbox);

        list.appendChild(li);
    });

    updateProgress();
}

// Update Progress
function updateProgress() {
    let completedCount = activities.filter(a => a.completed).length;
    progress.textContent = `${completedCount} out of ${activities.length} subjects completed`;
}

// Initial Render
renderActivities();
