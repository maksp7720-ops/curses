function getData() {
    const data = localStorage.getItem("tasks");
    return data ? JSON.parse(data) : [];
}

function saveData(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}