import { useState } from "react";
import Sidebar from "./components/Sidebar";
import CreateProjectMenu from "./components/CreateProjectMenu";

function App() {
  const [displayCreateProject, setDisplayCreateProject] = useState(false);
  const [projects, setProjects] = useState([]);

  function handleAddProjectMenu() {
    setDisplayCreateProject(true);
  }

  function handleCancelClick() {
    setDisplayCreateProject(false);
  }

  function handleSaveClick(projectData) {
    setProjects(prev => {
      const newProject = {
        id: crypto.randomUUID(),
        title: projectData.title,
        description: projectData.description,
        deadline: projectData.deadline
      };

      return [...prev, newProject];
    });
    
    setDisplayCreateProject(false);
  }

  return (
    <>
      <h1 className="my-8 text-center text-5xl font-bold">Project Manager</h1>
      <Sidebar 
        handleAddProjectMenu={handleAddProjectMenu} 
        projects={projects} 
      />
      {displayCreateProject && (
        <CreateProjectMenu 
          onCancel={handleCancelClick} 
          onSave={handleSaveClick}
        />
      )}
    </>
  );
}

export default App;
