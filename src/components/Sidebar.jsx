export default function Sidebar({handleAddProjectMenu, projects, handleSelectProjectId}) {

    function handleProjectClick(e) {
        handleSelectProjectId(e.currentTarget.dataset.projectId);
    }

    return (
        <aside>
            <h2>Your projects</h2>
            <button onClick={handleAddProjectMenu} type="button">+ Add Project</button>
            <ul className="projects-list">
                {projects.map(item => {
                    return (
                        <li key={item.id}>
                            <button onClick={handleProjectClick} data-project-id={item.id} type="button">{item.title}</button>
                        </li>
                    )
                })}
            </ul>
        </aside>
    )
}