
import React, { useState } from 'react';

import './App.css';


function App() {

  const initialTasks = [
    { id: 1, text: 'React revision', completed: false },
    { id: 2, text: 'Grocery shopping', completed: false },
    { id: 3, text: 'Work on project', completed: false },
    { id: 4, text: 'Python overview', completed: false },
    { id: 5, text: 'Household chores', completed: false },
  ];


  const [tasks, setTasks] = useState(initialTasks);
  
  const [newTask, setNewTask] = useState('');

 
  const addTask = () => {
    
    if (newTask.trim() !== '') {
     
      const newTaskObj = {
        id: tasks.length + 1, 
        text: newTask,
        completed: false,
      };
      
      setTasks([...tasks, newTaskObj]);
    
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
  
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
   
    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    
    const updatedTasks = tasks.filter((task) => task.id !== id);
    
    setTasks(updatedTasks);
  };


  return (
    <div className="app">
    
      <h1>My To-Do List</h1>
      
     
      <div className="input-container">
       
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)} 
          placeholder="Add a new task"
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="task-list">
        
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
         
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)} 
            />
            <span>{task.text}</span>
           
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App;