import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const[task, setTask]=useState("");
  const[tasks, setTasks]=useState(() =>{const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];});
  const[message, setMessage] = useState("");
  useEffect(()=> {localStorage.setItem("tasks",JSON.stringify(tasks));},[tasks]);

  function AddTask() 
  {
    const trimmedTask = task.trim();
    if(trimmedTask === "") 
      return;
    setTasks((prevTasks) => [...prevTasks,{ id: Date.now() + Math.random(), text: trimmedTask, completed: false },]);
    setTask("");
    setMessage("Added to list successfully!");
    setTimeout(() => setMessage(""),2000);
  }
  function toggleCompleted(id) {
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
    setTimeout(() => {
      if (tasks.length > 0 && tasks.every((t) => t.completed || t.id === id)) {
        setMessage("All tasks completed!");
        setTimeout(() => setMessage(""),2000);}},100);
       }
  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
    setMessage("Task deleted!");
    setTimeout(() => setMessage(""),2000);
  }
  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Your Daily Planner</h1>
      <h4 style={{ marginBottom: "15px" }}>what's in your list today?</h4>

      <div style={{ display: "flex",gap: "10px",marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Add to your list"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") AddTask();
          }}
          style={{
            padding:"8px",
            flexGrow:1,
            borderRadius:"6px",
            border:"none", }}/>
        <button
          onClick={AddTask}
          style={{
            padding:"8px 16px",
            borderRadius:"6px",
            border:"none",
            cursor:"pointer",
            background:"#000",
            color:"white",
          }} >
          Add
        </button>
      </div>
      {message && <p style={{ color:"white",fontWeight:"bold" }}>{message}</p>}
      {tasks.length > 0 && (
        <div>
          {tasks.map((t) => (
            <div
              key={t.id}
              style={{
                display:"flex",
                alignItems:"center",
                marginTop:"10px",
                padding:"10px",
                borderRadius:"8px",
                background:"white",
                boxShadow:"0 2px 6px rgba(0,0,0,0.12)", }} >
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleCompleted(t.id)}
                style={{ marginRight: "10px" }} />
              <span style={{
                  flexGrow: 1,
                  color:"black",
                  textDecoration:t.completed ? "line-through" : "none",
                  opacity:t.completed ? 0.6 : 1, }} >
                {t.text}
              </span>
              <button
                onClick={() => deleteTask(t.id)}
                style={{
                  background:"#0f0f10ff",
                  border:"none",
                  padding:"5px 10px",
                  borderRadius:"5px",
                  color:"white",
                  cursor:"pointer", }} >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;