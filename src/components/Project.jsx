import { useState } from "react"
import { validateDeadline } from "./CreateProjectMenu";
import Modal from "./Modal";
import ProgressBar from "./ProgressBar";

export default function Project({ project, onSaveEdit, onDelete, onAddTask, onTaskComplete }) {
    const [editing, setEditing] = useState(false);
    const [priorityValue, setPriorityValue] = useState(2);
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [modalConfig, setModalConfig] = useState({isOpen: false, type: null});
    const [pendingFormData, setPendingFormData] = useState(null);

    function getPriorityLabel(value) {
        if (value === "1") {
            return { 
                text: "Low", 
                color: "text-green-600" 
            };
        }
        if (value === "3") {
            return { 
                text: "High", 
                color: "text-rose-600" 
            }
        };
        return { 
            text: "Medium", 
            color: "text-amber-500" 
        };
    }

    function handleTaskSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const taskTitle = formData.get("task");
        const sliderNum = formData.get("prioritySlider");
        
        const priorityLabel = getPriorityLabel(sliderNum).text.toLowerCase();
        onAddTask(project.id, taskTitle, priorityLabel);
        
        e.target.reset();
        setPriorityValue(2); 
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        if (editing) {
            const formData = new FormData(e.target);
            const updatedData = Object.fromEntries(formData.entries());
            
            if (!validateDeadline(updatedData.deadline)) {
                alert("Select a valid deadline for your project");
                return;
            }
            setPendingFormData(updatedData);
            setModalConfig({isOpen: true, type: "save"});
        } else {
            setEditing(true);
        }
    }

    function confirmSave() {
        onSaveEdit({...pendingFormData, id: project.id});
        setEditing(false);
        setPendingFormData(null);
        setModalConfig({isOpen: false, type: null});
    }

    function confirmDelete() {
        onDelete(project.id);
        setModalConfig({isOpen: false, type: null});
    }

    function closeModal() {
        setModalConfig({isOpen: false, type: null});
        setPendingFormData(null);
    }

    function renderTasks() {
        const filteredTasks = project.tasks.filter(task => {
            const matchesStatus = statusFilter === "all" || task.status === statusFilter;
            const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
            return matchesStatus && matchesPriority;
        });

        if (filteredTasks.length === 0) {
            return (
                <p className="text-stone-400 italic mt-6 text-center text-sm py-4 border border-dashed border-stone-200 rounded-xl">
                    No matching items found for filters.
                </p>
            );
        }

        return (
            <ul className="space-y-3 mt-4">
                {filteredTasks.map(task => {
                    const isCompleted = task.status === "completed";
                    
                    let badgeStyles = "bg-stone-100 text-stone-700";
                    if (task.priority === "low") badgeStyles = "bg-green-50 text-green-700 border border-green-200";
                    if (task.priority === "medium") badgeStyles = "bg-amber-50 text-amber-700 border border-amber-200";
                    if (task.priority === "high") badgeStyles = "bg-rose-50 text-rose-700 border border-rose-200";

                    return (
                        <li key={task.id} className={`flex items-center justify-between p-4 rounded-xl border border-stone-200 bg-white shadow-sm hover:border-stone-300 transition-all ${isCompleted ? 'opacity-55' : ''}`}>
                            <div className="flex flex-col gap-1.5 flex-1 min-w-0 pr-4">
                                <h4 className={`font-semibold text-stone-800 text-sm sm:text-base truncate ${isCompleted ? 'line-through text-stone-400' : ''}`}>
                                    {task.title}
                                </h4>
                                <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-stone-500">
                                    <span className={`px-2 py-0.5 rounded-md uppercase tracking-wider text-[9px] font-bold ${badgeStyles}`}>
                                        {task.priority}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded-md border ${isCompleted ? 'bg-stone-100 text-stone-500 border-stone-200' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
                                        {task.status}
                                    </span>
                                    <span className="text-stone-400 hidden sm:inline">
                                        {task.createdAt.split("T")[0]}
                                    </span>
                                </div>
                            </div>
                            
                            {!isCompleted && (
                                <button 
                                    onClick={() => onTaskComplete(project.id, task.id)} 
                                    type="button"
                                    className="px-3 py-1.5 bg-stone-50 text-stone-700 hover:bg-stone-800 hover:text-stone-50 rounded-lg text-xs font-bold transition-all border border-stone-200 hover:border-stone-800 shadow-sm shrink-0"
                                >
                                    Complete
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
        );
    }

    return (
        <div className="w-full max-w-[42rem] bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm animate-fade-in">
            <Modal 
                isOpen={modalConfig.isOpen && modalConfig.type === "delete"} 
                onClose={closeModal} 
                onConfirm={confirmDelete}
                title="Delete Project?"
                confirmText="Yes, delete it"
                isDanger={true}
            >
                Are you sure you want to permanently delete <strong>{project.title}</strong>?
            </Modal>

            <Modal 
                isOpen={modalConfig.isOpen && modalConfig.type === "save"} 
                onClose={closeModal} 
                onConfirm={confirmSave}
                title="Save Changes?"
                confirmText="Save changes"
            >
                Are you sure you want to overwrite the project details for <strong>{project.title}</strong>?
            </Modal>
            <form className="border-b border-stone-100 pb-6" onSubmit={handleFormSubmit}>
                {editing ? (
                    <div className="space-y-4">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="project-title" className="text-xs font-bold uppercase tracking-wider text-stone-500">Title</label>
                            <input type="text" name="title" defaultValue={project.title} minLength={1} id="project-title" className="p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-stone-50 text-stone-700 text-sm" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="project-desc" className="text-xs font-bold uppercase tracking-wider text-stone-500">Description</label>
                            <textarea name="description" defaultValue={project.description} rows={4} minLength={1} id="project-desc" className="p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-stone-50 text-stone-700 text-sm resize-none" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="project-deadline" className="text-xs font-bold uppercase tracking-wider text-stone-500">Due date</label>
                            <input type="date" defaultValue={project.deadline} name="deadline" id="project-deadline" className="p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-stone-50 text-stone-700 text-sm" />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-3">
                        <div className="flex items-start sm:items-center justify-between gap-4 flex-col sm:flex-row">
                            <h2 className="text-2xl sm:text-3xl font-bold text-stone-800 tracking-tight truncate max-w-sm sm:max-w-md">{project.title}</h2>
                            <span className="shrink-0 text-xs font-bold text-stone-600 bg-stone-100 px-3 py-1.5 rounded-xl border border-stone-200">
                                Due {project.deadline}
                            </span>
                        </div>
                        <p className="text-stone-600 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{project.description}</p>
                    </div>
                )}
                <div className="flex justify-end gap-2 mt-6">
                    <button 
                        onClick={() => setModalConfig({isOpen: true, type: "delete"})} 
                        type="button" 
                        className="px-3 py-2 text-sm font-semibold text-rose-600 hover:text-rose-800 transition-colors"
                    >
                        Delete
                    </button>
                    <button type="submit" className="px-4 py-2 text-sm font-semibold text-stone-50 bg-stone-800 hover:bg-stone-700 rounded-xl shadow-sm transition-colors">
                        {editing ? "Save Details" : "Edit Details"}
                    </button>
                </div>
            </form>

            <div className="mt-8">
                <h3 className="text-lg sm:text-xl font-bold text-stone-800 mb-4">Tasks Dashboard</h3>
                <form className="bg-stone-50 border border-stone-200/80 p-5 rounded-2xl space-y-4 shadow-inner" onSubmit={handleTaskSubmit}>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="task-title" className="text-xs font-bold uppercase tracking-wider text-stone-500">Task Title</label>
                        <input type="text" minLength={1} required name="task" id="task-title" className="p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-white text-stone-700 text-sm" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="task-priority" className="text-xs font-bold uppercase tracking-wider text-stone-500 flex justify-between items-center">
                            Set Priority: 
                            <span className={`font-extrabold ${getPriorityLabel(priorityValue.toString()).color}`}>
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
                            onChange={(e) => setPriorityValue(parseInt(e.target.value))}
                            className="accent-stone-700 cursor-pointer w-full h-2 bg-stone-200 rounded-lg appearance-none"
                        />
                    </div>
                    <button type="submit" className="w-full py-2 bg-stone-800 hover:bg-stone-700 text-stone-50 font-semibold rounded-xl text-sm transition-colors shadow-sm">
                        Add Task Item
                    </button>
                </form>
                {project.tasks && project.tasks.length > 0 && (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-8 border-b border-stone-100 pb-3">
                        <div className="flex items-center gap-1 text-xs text-stone-500">
                            <span className="font-bold uppercase tracking-wider text-[10px] mr-1">Status:</span>
                            {["all", "pending", "completed"].map(status => (
                                <button 
                                    key={status}
                                    type="button" 
                                    onClick={() => setStatusFilter(status)} 
                                    className={`capitalize px-2.5 py-1 rounded-md transition-all font-semibold ${statusFilter === status ? "bg-stone-800 text-stone-50" : "hover:bg-stone-100 text-stone-600"}`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-stone-500">
                            <label htmlFor="filter-priority-select" className="font-bold uppercase tracking-wider text-[10px]">Priority:</label>
                            <select 
                                id="filter-priority-select"
                                value={priorityFilter} 
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className="p-1.5 border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-stone-500 text-stone-700 text-xs font-medium"
                            >
                                <option value="all">All Priorities</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                    </div>
                )}
                {project.tasks && project.tasks.length > 0 ? renderTasks() : (
                    <p className="text-stone-400 italic text-center text-sm py-8">No tasks recorded yet.</p>
                )}
                {project.tasks && project.tasks.length > 0 && <ProgressBar tasks={project.tasks} />}
            </div>
        </div>
    )
}