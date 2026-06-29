import { useState } from "react"
import { validateDeadline } from "./CreateProjectMenu";


export default function Project({project, onSaveEdit, onDelete, onAddTask, onTaskComplete}) {
    const [editing, setEditing] = useState(false);
    const [priorityValue, setPriorityValue] = useState(2);

    function getPriorityLabel(value) {
        if (value === "1") {
            return {
                text: "Low", 
                color: "text-green-500"
            };
        }
        if (value === "3") {
            return { 
                text: "High", 
                color: "text-red-500" 
            };
        }
        return { 
            text: "Medium", 
            color: "text-yellow-500" 
        };
    };

    function handleTaskSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const taskTitle = formData.get("task");
        const sliderNum = formData.get("prioritySlider");
        
        const priorityLabel = getPriorityLabel(sliderNum).text.toLowerCase();
        onAddTask(project.id, taskTitle, priorityLabel);
        
        e.target.reset();
        setPriorityValue(2); 
    };

    function handleFormSubmit(e) {
        e.preventDefault();
        
        if (editing) {
            const formData = new FormData(e.target);
            const updatedData = Object.fromEntries(formData.entries());
            
            if (!validateDeadline(updatedData.deadline)) {
                alert("Select a valid deadline for your project");
                return;
            }

            onSaveEdit({ ...updatedData, id: project.id });
        }
        
        setEditing(prev => !prev);
    };

    function renderTasks() {
        return (
            <ul className="mt-4 space-y-4">
                {project.tasks.map(task => {
                    return (
                        <li key={task.id} className="p-4 border rounded shadow-sm">
                            <div className="task-body">
                                <h4 className="font-bold">{task.title}</h4>
                                <div className="task-priority">Priority: {task.priority}</div>
                                <div className="task-status">Status: {task.status}</div>
                                <div className="task-date">
                                    Created at: {task.createdAt.split("T")[0]}
                                </div>
                            </div>
                            {task.status === "pending" && (
                                <button 
                                    className="mt-2 text-blue-600 hover:text-blue-800"
                                    onClick={() => onTaskComplete(project.id, task.id)} 
                                    type="button"
                                >
                                    Complete task
                                </button>
                            )}
                        </li>
                    )
                })}
            </ul>
        )
    }

    return (
        <div id="project">
            <form className="project__form" onSubmit={handleFormSubmit}>
                {
                editing 
                ? 
                <div className="project_inputs">
                    <div>
                        <label htmlFor="project-title">Title</label>
                        <input type="text" name="title" defaultValue={project.title} minLength={1} id="project-title" />
                    </div>
                    <div>
                        <label htmlFor="project-desc">Description</label>
                        <textarea name="description" defaultValue={project.description} rows={5} cols={25} minLength={1} id="project-desc" />
                    </div>
                    <div>
                        <label htmlFor="project-deadline">Due date</label>
                        <input type="date" defaultValue={project.deadline} name="deadline" id="project-deadline" />
                    </div>
                </div>
                : 
                <div className="project__info">
                    <h2>{project.title}</h2>
                    <div>{project.deadline}</div>
                    <p>{project.description}</p>
                </div>
                }
                <div className="project__actions">
                    <button onClick={() => onDelete(project.id)} type="button">Delete</button>
                    <button type="submit">{editing ? "Save" : "Edit"}</button>
                </div>
            </form>
            <div className="project__tasks tasks">
                <h2>Tasks</h2>
                <form className="tasks-form" onSubmit={handleTaskSubmit}>
                    <div className="task-input-group">
                        <label htmlFor="task-title">Task Name</label>
                        <input type="text" minLength={1} required name="task" id="task-title" />
                    </div>
                    <div className="task-input-group">
                        <label htmlFor="task-priority">
                            Priority: <span className={getPriorityLabel(priorityValue.toString()).color}>
                                {getPriorityLabel(priorityValue.toString()).text}
                            </span>
                        </label>
                        <input 
                            type="range" 
                            name="prioritySlider"
                            id="task-priority"
                            min="1" 
                            max="3" 
                            step="1" 
                            value={priorityValue}
                            onChange={(e) => setPriorityValue(e.target.value)}
                        />
                    </div>
                    <button type="submit">Add task</button>
                </form>
                {project.tasks && project.tasks.length > 0 ? renderTasks() : <p>No tasks yet</p>}
            </div>
        </div>
    )
}