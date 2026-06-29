export default function CreateProjectMenu({ onCancel, onSave }) {
    
    const handleSubmit = e => {
        e.preventDefault(); 
    
        const formData = new FormData(e.target);
        const projectData = Object.fromEntries(formData.entries());
        if (!validateDeadline(projectData.deadline)) {
            alert("Select a valid deadline for your project");
            return;
        }
        onSave(projectData); 
    };

    function validateDeadline(selectedDateStr) {
        const selectedDate = new Date(selectedDateStr);
        const today = new Date();
        selectedDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);
      
        if (selectedDate < today) {
          return false;
        }
        
        return true;
      }


    return (
        <div id="project-create-menu">
            <form className="project-create-menu__form" onSubmit={handleSubmit}>
                <header>
                    <button type="button" onClick={onCancel}>Cancel</button>
                    <button type="submit">Save</button>
                </header>
                
                <div className="project-create-menu__input">
                    <label htmlFor="project-title">Title</label>
                    <input type="text" name="title" minLength={1} id="project-title" required />
                </div>
                
                <div className="project-create-menu__input">
                    <label htmlFor="project-desc">Description</label>
                    <textarea name="description" rows={5} cols={25} minLength={1} id="project-desc" required />
                </div>
                
                <div className="project-create-menu__input">
                    <label htmlFor="project-deadline">Due date</label>
                    <input type="date" name="deadline" id="project-deadline" required />
                </div>
            </form>
        </div>
    );
}