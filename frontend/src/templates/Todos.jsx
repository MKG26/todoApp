import { useState, useEffect } from "react";
import axios from "axios";
import "./Todos.css"
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

export default function Todos() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const navigate = useNavigate();
 



  const getAuthHeader = () => {

    const token = localStorage.getItem('access_token');

    return {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
  };



  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login')
  }


  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/todos/`,
        getAuthHeader()
      );
      setTasks(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
      }
      console.log("Error - ", error);
    }
  };

  const addTask = async () => {
    try {
      if (inputValue.trim() !== "") {
        const response = await axios.post(
          `${API_URL}/api/todos/add`,
          {
            title: inputValue,
            completed: false,
          },
          getAuthHeader()
        );

        setTasks([...tasks, response.data]);
        setInputValue("");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
      }
      console.log("Error - ", error);
    }
  };


    const toggleCompleted = async (taskId) => {
    try {

        const taskToUpdate = tasks.find((task) => task.id === taskId);
    
      if (taskToUpdate) {
        const response = await axios.put(
          `${API_URL}/api/todos/${taskId}/update`,
          {
            completed: !taskToUpdate.completed,
          },
          getAuthHeader()

        );
          
          const updatedTasks = tasks.map(task => {
            return task.id === taskId ? {...task, completed: response.data.completed} : task;
          })


        setTasks(updatedTasks);

      }
    } catch (error) {
      console.log("Error - ", error);
    }
  };




  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/api/todos/${taskId}/delete`,
        getAuthHeader()
      );
      const updatedTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(updatedTasks);
    } catch (error) {
      console.log("Error - ", error);
    }
  };




  const handleSubmit = (e) => {
    e.preventDefault();
    addTask();
  };
  


   useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <main id="todolist">
      <h1>
        Todo List
        <span>Get things done, one item at a time.</span>
      </h1>

      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <span className="label">{task.title}</span>
              <div className="actions">
                {!task.completed && (
                  <button className="btn-picto" type="button" onClick={() => toggleCompleted(task.id)}>
                    <i aria-hidden="true" className="material-icons">check</i>
                  </button>
                )}
                <button className="btn-picto" type="button" onClick={() => deleteTask(task.id)}>
                  <i aria-hidden="true" className="material-icons">
                    delete
                  </i>
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="emptylist">Your todo list is empty.</p>
      )}

      <form name="newform" onSubmit={handleSubmit}>
        <label htmlFor="newitem">Add to the todo list</label>
        <input
          type="text"
          name="newitem"
          id="newitem"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add item</button>
      </form>

       <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
    </main>
  );
}
