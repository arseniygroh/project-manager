import { useState } from "react";

export default function Sidebar({ handleAddProjectMenu, projects, handleSelectProjectId }) {
    const [projectQuery, setProjectQuery] = useState("");

    function handleProjectClick(e) {
        const projectId = e.currentTarget.dataset.projectId;
        handleSelectProjectId(projectId);
    }

    const projectsToDisplay = projects.filter(p => p.title.toLowerCase().includes(projectQuery.toLowerCase()));

    return (
        <aside className="w-64 bg-stone-900 text-stone-200 px-6 py-16 flex flex-col md:w-72 h-screen sticky top-0 shrink-0 shadow-xl">
            <form className="mb-6 flex flex-col gap-1.5" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="titleQuery" className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Search projects
                </label>
                <input 
                    id="titleQuery" 
                    type="text" 
                    value={projectQuery}
                    onChange={(e) => setProjectQuery(e.target.value)} 
                    name="titleQuery" 
                    placeholder="Type to filter..."
                    className="w-full px-3 py-2 text-sm rounded-lg bg-stone-800 border border-stone-700/50 text-stone-200 placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-stone-600 transition-all shadow-inner"
                />
            </form>

            <h2 className="mb-3 font-bold uppercase tracking-wider text-stone-200 text-sm">
                Your Projects
            </h2>
            
            <button 
                onClick={handleAddProjectMenu} 
                type="button"
                className="w-full px-4 py-2.5 text-sm rounded-lg bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-stone-100 transition-colors mb-6 font-semibold text-left shadow-inner"
            >
                + Add Project
            </button>
            
            {projectsToDisplay && projectsToDisplay.length > 0 ? (
                <ul className="space-y-1 overflow-y-auto flex-1 pr-1 border-t border-stone-800/60 pt-4">
                    {projectsToDisplay.map(item => (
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
            ) : (
                <p className="text-stone-500 text-xs italic text-center py-4 border-t border-stone-800/60">
                    There are no projects
                </p>
            )}
        </aside>
    );
}