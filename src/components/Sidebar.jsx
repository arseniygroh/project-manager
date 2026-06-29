export default function Sidebar({ handleAddProjectMenu, projects, handleSelectProjectId }) {
    
    function handleProjectClick(e) {
        const projectId = e.currentTarget.dataset.projectId;
        handleSelectProjectId(projectId);
    }

    return (
        <aside className="w-64 bg-stone-900 text-stone-200 px-6 py-16 flex flex-col md:w-72 h-screen sticky top-0 shrink-0 shadow-xl">
            <h2 className="mb-6 font-bold uppercase tracking-wider text-stone-200 text-lg">
                Your Projects
            </h2>
            <button 
                onClick={handleAddProjectMenu} 
                type="button"
                className="w-full px-4 py-2.5 text-sm rounded-lg bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-stone-100 transition-colors mb-6 font-semibold text-left shadow-inner"
            >
                + Add Project
            </button>
            
            <ul className="space-y-1 overflow-y-auto flex-1 pr-1 border-t border-stone-800 pt-4">
                {projects.map(item => (
                    <li key={item.id}>
                        <button 
                            data-project-id={item.id} 
                            onClick={handleProjectClick} 
                            type="button"
                            className="w-full text-left px-4 py-2 rounded-md text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-all font-medium truncate text-sm"
                        >
                            {item.title}
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    )
}