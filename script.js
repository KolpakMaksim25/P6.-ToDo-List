// TODO: Implement the addTask function
function addTask() {
    // 1. Отримати значення з поля вводу
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();
    const taskList = document.getElementById("taskList");

    // 2. Перевірити, чи поле не порожнє
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // 3. Створити новий елемент списку (li)
    const li = document.createElement("li");

    // Елемент із текстом завдання
    const span = document.createElement("span");
    span.textContent = taskText;

    // 4. Створити кнопку "Complete" (✅)
    const completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✓";
    completeBtn.title = "Mark as complete";
    completeBtn.addEventListener("click", () => {
        span.classList.toggle("completed");
    });

    // 5. Створити кнопку "Remove" (🗑)
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.addEventListener("click", () => {
        li.remove();
    });

    // Додати елементи у li
    li.appendChild(completeBtn);
    li.appendChild(span);
    li.appendChild(removeBtn);

    // Додати завдання у список
    taskList.appendChild(li);

    // 6. Очистити поле вводу
    input.value = "";
}
