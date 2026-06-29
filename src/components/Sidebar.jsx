export default function Sidebar({handleAddProjectMenu, projects}) {
    return (
        <aside>
            <h2>Your projects</h2>
            <button onClick={handleAddProjectMenu} type="button">+ Add Project</button>
            <ul className="projects-list">
                {projects.map(item => {
                    return (
                        <li key={item.id}>
                            <button data-project-id={item.id} type="button">{item.title}</button>
                        </li>
                    )
                })}
            </ul>
        </aside>
    )
}