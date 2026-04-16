function renderStats() {
    const tasks = getData();

    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("active").textContent = active;
}

document.addEventListener("DOMContentLoaded", renderStats);