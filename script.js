const button = document.getElementById("greetingButton");
button.addEventListener("click", () => {
const message = document.getElementById("greeting");
message.textContent = "You got this! Let's get productive!";
});
const taskInput = document.getElementById("taskInput");

taskInput.addEventListener("input", () => {
if (taskInput.value.length > 0) {
taskInput.style.backgroundColor = "#e4f5e9";
} else {
taskInput.style.backgroundColor = "white";
}
});
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

addButton.addEventListener("click", () => {
const taskText = taskInput.value.trim();

if (taskText === "") {
return;
}

const listItem = document.createElement("li");
const taskName = document.createElement("span");
const removeButton = document.createElement("button");

taskName.textContent = taskText;
removeButton.textContent = "Remove";

removeButton.addEventListener("click", () => {
listItem.remove();
});

listItem.appendChild(taskName);
listItem.appendChild(removeButton);
taskList.appendChild(listItem);

taskInput.value = "";
taskInput.style.backgroundColor = "white";
});