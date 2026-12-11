console.log("JavaScript is connected!");
// Get the form and input elements from HTML
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

//Listen for form submission
  taskForm.addEventListener("submit",(event)=> {
    event.preventDefault();
    
// Get the text enetered by the user
const taskText = taskInput.value.trim();

//Stop if the input is empty
if(taskText === "") {
    return;
}

//Create a new list item
const taskItem = document.createElement("li");
//Add the task text to the list item
  taskItem.textContent =taskText;
//Ad the list item to the task list;
  taskList.appendChild(taskItem);
//Clear the input field
  taskInput.value = "";
  });