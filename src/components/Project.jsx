import { useState } from "react"
import { validateDeadline } from "./CreateProjectMenu";


export default function Project({project, onSaveEdit, onDelete}) {
    const [editing, setEditing] = useState(false);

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
            <div className="project_tasks">
                <h2>Tasks</h2>
                <form>
                    <input type="text" minLength={1} required name="task" />
                    <button type="submit">Add task</button>
                </form>
                {project.tasks ? <ul className="tasks-list"></ul> : <p>No tasks yet</p>}
            </div>
        </div>
    )
}