import { useState } from "react";
import { createTask } from "../services/taskService";
import "../styles/Taskform.css";

function TaskForm({ fetchTasks }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Prevent blank item creation submissions
        if (!title.trim()) return;

        try {
            await createTask({
                title,
                description,
                priority
            });
            
            // Reload dashboard rows data instantly
            await fetchTasks();

            // Clear the input fields so it's ready for a fresh input text value
            setTitle("");
            setDescription("");
            setPriority("Medium");

            console.log("Task Added Successfully");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-form-card">
            
            {/* Task Title Input Field */}
            <input
                className="form-input"
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            {/* Task Description Input Field */}
            <input
                className="form-input"
                type="text"
                placeholder="Add details or description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            {/* Action Row containing dropdown configurations and final submission button */}
            <div className="form-actions-row">
                <div className="select-wrapper">
                    <span>Priority:</span>
                    <select
                        className="form-select"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <button type="submit" className="submit-btn">
                    Add Task
                </button>
            </div>

        </form>
    );
}

export default TaskForm;