function handleSubmit(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    if (!title || !priority || !dueDate) {
        alert("Заполните все поля!");
        return;
    }

    const tasks = getData();

    const newTask = {
        id: generateId(),
        title: title,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(newTask);
    saveData(tasks);

    window.location.href = "index.html";
}

document
    .getElementById("taskForm")
    .addEventListener("submit", handleSubmit);