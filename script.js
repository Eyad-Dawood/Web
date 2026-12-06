const startForm = document.getElementById("start-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("username-error");
const passwordError = document.getElementById("password-error");
const passwordRules = document.getElementById("password-rules");
const tasks = document.getElementById("tasks");
const greeting = document.getElementById("greeting");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task");
const taskError = document.getElementById("task-error");
const taskList = document.getElementById("task-list");
const emptyList = document.getElementById("empty-list");

const usernames = ["admin", "ahmed", "ali"];
const passwords = ["Sa123456!", "Sa123456!", "Sa123456!"];

passwordInput.onfocus = function () {
    passwordRules.style.visibility = "visible";
};

passwordInput.onblur = function () {
    passwordRules.style.visibility = "hidden";
};

startForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    usernameError.textContent = "";
    passwordError.textContent = "";

    if (username === "") {
        usernameError.textContent = "Enter your username.";
        usernameInput.focus();
        return;
    }

    let userIndex = -1;

    for (let i = 0; i < usernames.length; i++) {
        if (username === usernames[i]) {
            userIndex = i;
            break;
        }
    }

    if (userIndex === -1) {
        usernameError.textContent = "Username not found.";
        usernameInput.focus();
        return;
    }

    if (
        password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password) ||
        !/[!@#$%^&*]/.test(password)
    ) {
        passwordError.textContent = "Password does not meet the requirements below.";
        passwordInput.focus();
        return;
    }

    if (password !== passwords[userIndex]) {
        passwordError.textContent = "Invalid password.";
        passwordInput.focus();
        return;
    }

    greeting.textContent = "Hello, " + username + "!";
    startForm.reset();
    startForm.hidden = true;
    tasks.hidden = false;
    taskInput.focus();
});

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const task = taskInput.value.trim();

    if (task === "") {
        taskError.textContent = "Enter a task name.";
        taskInput.focus();
        return;
    }

    const item = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");
    const actions = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    checkbox.type = "checkbox";
    text.textContent = task;
    actions.className = "task-actions";
    editButton.type = "button";
    editButton.textContent = "Edit";
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    editButton.addEventListener("click", function () {
        const newName = prompt("Edit task name:", text.textContent);

        if (newName !== null && newName.trim() !== "") {
            text.textContent = newName.trim();
        }
    });

    deleteButton.addEventListener("click", function () {
        item.remove();
        emptyList.hidden = taskList.children.length > 0;
        taskInput.focus();
    });

    label.append(checkbox, text);
    actions.append(editButton, deleteButton);
    item.append(label, actions);
    taskList.append(item);

    emptyList.hidden = true;
    taskError.textContent = "";
    taskForm.reset();
    taskInput.focus();
});
