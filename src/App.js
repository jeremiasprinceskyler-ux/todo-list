import React, { useState, useEffect, useRef } from "react";
import "./App.css"; // put your styles here


const taskImages = {
  basketball: {
    
    url: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Basketball.png",
    alt: "Basketball",
     message: "Basketball is great for teamwork and fitness!",
  },
  jogging: {
    url: "/download (2).jfif",
    alt: "Jogging",
    message: "Jogging boosts your cardiovascular health!",
  },
  baseball: {
    url: "/download (3).jfif",
    alt: "Baseball",
    message: "Baseball improves hand-eye coordination!",
  },
  soccer: {
    url: "/download (4).jfif",
    alt: "Soccer",
    message: "Soccer enhances agility and coordination!",
  },
  "washing dishes": {
    url: "/download (5).jfif",
    alt: "Washing Dishes",
    message: "Washing dishes helps improve your cleanliness habits!",
  },
  sleeping: {
    url: "/download (6).jfif",
    alt: "Sleeping",
    message: "Sleeping is essential for overall health and well-being!",
  },
  drinking: {
    url: "/download (7).jfif",
    alt: "Drinking",
    message: "Drinking water is vital for hydration and health!",
  },
  church: {
    url: "/download (8).jfif",
    alt: "Church",
    message: "Attending church can provide community support and spiritual growth!",
  },
  "playing games": {
    url: "/images (1).jfif",
    alt: "Playing Games",
    message: "Playing games can enhance cognitive skills and provide entertainment!",
  },
  date: {
    url: "/download (9).jfif",
    alt: "Date",
    message: "Going on a date can strengthen relationships and create lasting memories!",
  },
};


export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [toast, setToast] = useState(false);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input.trim(), completed: false },
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
    if (!tasks.find((t) => t.id === id).completed) {
      showToast();
    }
  };

  const editTask = (id, newText) => {
    if (!newText.trim()) {
      deleteTask(id);
      return;
    }
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <div className="header">
        <h1>To-Do List</h1>
        <p>Add and manage your tasks</p>
      </div>
      <div className="card">
        <div className="input-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="New task..."
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>Add</button>
        </div>
        <div className="task-list">
          {tasks.length === 0 && (
            <div className="empty">No tasks yet. Add one to start!</div>
          )}
          {tasks.map((task) => {
            const key = task.text.toLowerCase();
            const imageData = taskImages[key];
            const taskClass =
              key === "basketball"
                ? "basketball"
                : key === "soccer"
                ? "soccer"
                : "";
            return (
              <TaskItem
                key={task.id}
                task={task}
                taskClass={taskClass}
                imageData={imageData}
                toggleTask={toggleTask}
                editTask={editTask}
                deleteTask={deleteTask}
              />
            );
          })}
        </div>
      </div>
      {toast && <div className="toast">You have completed this task!</div>}
    </div>
  );
}

function TaskItem({ task, taskClass, imageData, toggleTask, editTask, deleteTask }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  const handleBlur = () => {
    editTask(task.id, text);
    setEditing(false);
  };

  // Long press to edit (mobile)
  let touchTimer;
  const handleTouchStart = () => {
    touchTimer = setTimeout(() => setEditing(true), 500);
  };
  const handleTouchEnd = () => clearTimeout(touchTimer);

  return (
    <div
      className={`task ${task.completed ? "completed" : ""} ${taskClass}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={handleTouchEnd}
    >
      <div
        className="task-checkbox"
        role="button"
        onClick={() => toggleTask(task.id)}
      >
        {task.completed ? "✔" : ""}
      </div>
      {editing ? (
        <input
          ref={inputRef}
          className="task-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={(e) => e.key === "Enter" && handleBlur()}
        />
      ) : (
        <div className="task-text">{task.text}</div>
      )}

      {imageData && (
        <>
          <img className="task-image" src={imageData.url} alt={imageData.alt} />
          {imageData.message && (
            <div className="task-message">{imageData.message}</div>
          )}
        </>
      )}

      <div className="task-actions">
        <button onClick={() => setEditing(true)}>✏️</button>
        <button onClick={() => deleteTask(task.id)}>🗑️</button>
      </div>
    </div>
  );
}
