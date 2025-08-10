const missions = [
    "Post on X with #UnionTesters",
    "Engage in Discord (send a message)",
    "Complete 1 testnet transaction",
    "Invite 1 friend to Union",
    "Give feedback on the Union dApp"
];

const missionList = document.getElementById("mission-list");
const streakCount = document.getElementById("streak-count");

// Load saved progress
let savedData = JSON.parse(localStorage.getItem("unionTracker")) || {
    streak: 0,
    lastDate: "",
    completed: []
};

// Create mission checkboxes
missions.forEach((mission, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${mission}</span>
        <input type="checkbox" ${savedData.completed.includes(index) ? "checked" : ""}>
    `;
    missionList.appendChild(li);

    li.querySelector("input").addEventListener("change", () => {
        if (li.querySelector("input").checked) {
            savedData.completed.push(index);
        } else {
            savedData.completed = savedData.completed.filter(i => i !== index);
        }
        checkStreak();
        localStorage.setItem("unionTracker", JSON.stringify(savedData));
    });
});

// Check streak logic
function checkStreak() {
    const today = new Date().toLocaleDateString();

    if (savedData.completed.length === missions.length) {
        if (savedData.lastDate !== today) {
            savedData.streak++;
            savedData.lastDate = today;
        }
    }

    streakCount.textContent = savedData.streak;
}

checkStreak();
