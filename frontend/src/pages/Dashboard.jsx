
import "../styles/Dashboard.css";
import { useEffect, useState } from "react";
import { getTasks, deleteTask, updateTask } from "../services/taskService";
import TaskForm from "../components/TaskForm";
import { askAI } from "../services/AiService";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [showAI, setShowAI] = useState(false);
    const [aiResponse, setAiResponse] = useState("");

    const fetchTasks = async () => {
        const data = await getTasks();
        setTasks(data);
    };

    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            await fetchTasks();
        } catch (error) {
            console.log(error);
        }
    };

    const handleToggle = async (task) => {
        try {
            await updateTask(task._id, { completed: !task.completed });
            await fetchTasks();
        } catch (error) {
            console.log(error);
        }
    };

    const handleAI = async (prompt) => {
        try {
            setAiResponse("Thinking...");
            const response = await askAI(prompt);
            setAiResponse(response);
        } catch (error) {
            setAiResponse("Failed to get AI response.");
            console.log(error);
        }
    };

    // NEW HANDLER: Captures your actual task data, opens the modal, and asks Gemini
    const handleIndividualTaskBreakdown = async (taskTitle, taskDescription) => {
        setShowAI(true);
        const dynamicPrompt = `Task Title: ${taskTitle}. Context: ${taskDescription || "No description provided."}`;
        await handleAI(dynamicPrompt);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div className="dashboard-page-wrapper">
            <h1 className="dashboard-title">AI Task Manager</h1>

            <div className="dashboard-grid-layout">
                {/* LEFT PANEL */}
                <div className="form-column-panel">
                    <TaskForm fetchTasks={fetchTasks} />
                    <div className="ai-launch-card">
                        <h3>🤖 AI Assistant</h3>
                        <p>Generate study plans, task priorities, task breakdowns and recommendations.</p>
                        <button className="use-ai-btn" onClick={() => setShowAI(true)}>
                            Use AI
                        </button>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div className="tasks-column-feed">
                    {tasks.map((task) => (
                        <div key={task._id} className={`task-card ${task.completed ? "is-completed" : ""}`}>
                            <div className="task-content-block">
                                <div className="task-header">
                                    <input
                                        className="task-checkbox"
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => handleToggle(task)}
                                    />
                                    <h3 className={`task-title ${task.completed ? "completed" : ""}`}>
                                        {task.title}
                                    </h3>
                                </div>
                                <p className={`task-description ${task.completed ? "completed" : ""}`}>
                                    {task.description}
                                </p>
                            </div>

                            <div className="task-actions">
                                {task.completed && <span className="completed-badge">Completed</span>}
                                
                                {/* NEW BUTTON: Added inline inside each task card template */}
                                <button 
                                    className="ai-breakdown-btn"
                                    onClick={() => handleIndividualTaskBreakdown(task.title, task.description)}
                                    style={{ marginRight: "10px", backgroundColor: "#6200ea", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                >
                                    Breakdown Task ✨
                                </button>

                                <button className="delete-btn" onClick={() => handleDelete(task._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* AI OVERLAY */}
            {showAI && (
                <div className="ai-overlay">
                    <div className="ai-modal">
                        <button className="close-btn" onClick={() => { setShowAI(false); setAiResponse(""); }}>
                            ✖
                        </button>

                        <h2 className="ai-title">🤖 AI Assistant</h2>

                        <div className="ai-layout">
                            <div className="ai-features">
                                <button onClick={() => handleAI("Create a daily study plan for CN, DBMS, OOPS and Aptitude.")}>
                                    Generate Daily Plan
                                </button>
                                <button onClick={() => handleAI("Suggest task priorities for a student.")}>
                                    Suggest Task Priority
                                </button>
                                <button onClick={() => handleAI("Break down a large task into smaller actionable steps.")}>
                                    General Breakdown Guide
                                </button>
                                <button onClick={() => handleAI("Give study recommendations for Computer Science subjects.")}>
                                    Study Recommendations
                                </button>
                            </div>

                            <div className="ai-response">
                                <h3>AI Output</h3>
                                <p style={{ whiteSpace: "pre-line" }}>{aiResponse}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;