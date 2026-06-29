export default function Sidebar({handleAddProjectMenu}) {
    return (
        <aside>
            <h2>Your projects</h2>
            <button onClick={handleAddProjectMenu} type="button">+ Add Project</button>
        </aside>
    )
}