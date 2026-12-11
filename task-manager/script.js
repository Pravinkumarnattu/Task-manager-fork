const addTaskInput = document.getElementById("add-task-input");
const addTaskButton = document.getElementById("add-task-button");
const deleteTaskButton = document.getElementById("delete-task-button");

const tasksList = [];

addTaskButton.addEventListener("click", () => {
  const taskText = addTaskInput.value.trim();
  if (taskText !== "") {
    tasksList.push(taskText);
  } else {
    alert("Please enter a task before adding.");
  }
  addTaskInput.value = "";
});

deleteTaskButton.addEventListener("click", () => {
  if (tasksList.length > 0) {
    tasksList.length = 0;
  }
});
let number = 1;

if (tasksList.length > 0) {
  console.log("User logged in");
} else {
  console.log("User not logged in");
}


