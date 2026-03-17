function renderTasks() {
    const tasks = getData();
    const taskList = document.getElementById("taskList");
    const taskCount = document.getElementById("taskCount");

    taskList.innerHTML = "";
    taskCount.textContent = tasks.length;

    tasks.forEach(function (task) {

        const card = document.createElement("div");
        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            saveData(tasks);
            renderTasks();
        });

        let priorityClass = "";

        if (task.priority === "Высокий") {
            priorityClass = "priority-high";
        } else if (task.priority === "Средний") {
            priorityClass = "priority-medium";
        } else {
            priorityClass = "priority-low";
        }

        const info = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = task.title;

        const priority = document.createElement("p");
        priority.textContent = "Приоритет: " + task.priority;
        priority.className = priorityClass;

        const date = document.createElement("p");
        date.textContent = "Дата: " + task.dueDate;

        info.appendChild(title);
        info.appendChild(priority);
        info.appendChild(date);

        // --- DELETE BUTTON ---
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Удалить";
        deleteBtn.className = "btn danger";

        deleteBtn.addEventListener("click", function () {
            const confirmDelete = confirm("Вы уверены, что хотите удалить задачу?");

            if (confirmDelete) {
                const updatedTasks = tasks.filter(function (t) {
                    return t.id !== task.id;
                });

                saveData(updatedTasks);
                renderTasks();
            }
        });

        card.appendChild(checkbox);
        card.appendChild(info);
        card.appendChild(deleteBtn);

        taskList.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    renderTasks();
});