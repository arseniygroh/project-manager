export function validateDeadline(selectedDateStr) {
    const selectedDate = new Date(selectedDateStr);
    const today = new Date();
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
  
    if (selectedDate < today) {
      return false;
    }
    
    return true;
}


export default function CreateProjectMenu({ onCancel, onSave }) {

    function handleSubmit(e) {
        e.preventDefault(); 
    
        const formData = new FormData(e.target);
        const projectData = Object.fromEntries(formData.entries());
        if (!validateDeadline(projectData.deadline)) {
            alert("Select a valid deadline for your project");
            return;
        }
        onSave(projectData); 
    };

    return (
        <div className="w-full max-w-[36rem] bg-white p-8 rounded-2xl shadow-md border border-stone-200/60 animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-5">
                <header className="flex items-center justify-between border-b border-stone-100 pb-4 mb-2">
                    <h3 className="text-xl font-bold text-stone-800">New Project Info</h3>
                    <div className="flex items-center gap-2">
                        <button 
                            type="button" 
                            onClick={onCancel}
                            className="text-stone-600 hover:text-stone-900 transition-colors font-medium text-sm px-3 py-2"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="px-4 py-2 bg-stone-800 text-stone-50 hover:bg-stone-700 transition-colors rounded-xl font-semibold text-sm shadow-sm"
                        >
                            Save Project
                        </button>
                    </div>
                </header>
                
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="project-title" className="text-xs font-bold uppercase tracking-wider text-stone-500">Title</label>
                    <input 
                        type="text" 
                        name="title" 
                        minLength={1} 
                        id="project-title" 
                        required 
                        className="w-full p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-stone-50/50 text-stone-700 text-sm"
                    />
                </div>
                
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="project-desc" className="text-xs font-bold uppercase tracking-wider text-stone-500">Description</label>
                    <textarea 
                        name="description" 
                        rows={4} 
                        minLength={1} 
                        id="project-desc" 
                        required 
                        className="w-full p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-stone-50/50 text-stone-700 text-sm resize-none"
                    />
                </div>
                
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="project-deadline" className="text-xs font-bold uppercase tracking-wider text-stone-500">Due date</label>
                    <input 
                        type="date" 
                        name="deadline" 
                        id="project-deadline" 
                        required 
                        className="w-full p-2.5 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-500 bg-stone-50/50 text-stone-700 text-sm"
                    />
                </div>
            </form>
        </div>
    );
}