To-Do-App(using React)

This To-Do-App is a simple and interactive To-Do List application built using React. 
It Helps users add daily tasks,mark them as completed and also delete them.
The project demonstrates basic React concepts like state management, conditional rendering, and localStorage usage.
The goal of the project is to understand the basics od React such as state management,event handling,conditional rendering and component based UI design.

This app allows users to:

  -Add tasks
  -Mark tasks as completed
  -Delete tasks
  -store tasks even after refreshing the page

Major Features:

 -Add Tasks:
           - User can type task into the input field and click Add or press Enter
           -Empty or blank tasks are not added
           -A success message is shown when a task is added.
 -Delete Tasks
           -Each task has a Delete button.
           -Clicking it removes the task from the list.
           -A message is displayed when a task is deleted.
 -When all tasks are completed, a message is displayed to inform the user.
 -Tasks are saved in the browser using localstorage.Hence the task list remains available even after refreshing or reopening the page.

Major Technologies used:

- React (Vite)
- JavaScript (JSX)
- CSS
- HTML
  
Code explanation:

- useState, is used to store the task input, task list and messages shown to the user.
- AddTask(), function adds new task object containing an id,text,and complete status to the Tasks array.
- Each task has a checkbox.when the checkbox is clicked, the toggleCompleted state and shows a line-through effect.
- The deleteTask() function removes a task from the list.

State Variables

const [task, setTask] = useState("");
const [tasks, setTasks] = useState([]);
const [message, setMessage] = useState("");

task: stores the currently user input value
tasks: stores all to-do items as objects
message: display user feedback messages

Adding a Task

function AddTask() {
  const trimmedTask = task.trim();
  if (trimmedTask === "") return;

 -prevents empty tasks using trim()
 -creates new task object with:
     id
     text
     completed status
  -Updates the task list and clears the input field
  

Deleting a Task

  function deleteTask(id) {
  setTasks(prev => prev.filter(task => task.id !== id));
}

 -Removes the selected task using filter()
 -Instantly updates the UI

Local Storage

- Tasks are saved whenever the task list changes
- Tasks are loaded when the app starts
- Ensures the storage of data

UI and styling:

- Gradient background is applied for a clean,fresh and modern look
- Centered layout for better focus
- Hover effects on buttons and tasks
- completed tasks are visually differentiated

How to Run the code:

1. Clone the repository:
   git clone https://github.com/kajalbhagyanath/To-Do-App.git

2. Navigate to the project folder
   cd todo-app
   
3. Install dependencies
   npm install

4. Run the app
   npm run dev

Learing outcomes:
- Understand how React state works using useState.
- Handling user input and Events.
- Updating UI dynamically.
- Using local storage for saving user input data.

AUTHOR:
Name:Kajal P T
B Tech in Computer Science(undergraduate)
Purpose: Learning Web development using React
  
