import { useState } from "react";
import Sidebar from "./components/Sidebar";
import CreateProjectMenu from "./components/CreateProjectMenu";

function App() {
  const [displayCreateProject, setDisplayCreateProject] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  function handleAddProjectMenu() {
    setDisplayCreateProject(true);
    setSelectedProjectId(null);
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

  function handleSelectProjectId(id) {
    setSelectedProjectId(id);
    setDisplayCreateProject(false);
  }

  function getProject() {
    if (selectedProjectId) {
      return projects.find(p => p.id === selectedProjectId);
    }
  }


  return (
    <>
      <h1 className="my-8 text-center text-5xl font-bold">Project Manager</h1>
      <Sidebar 
        handleAddProjectMenu={handleAddProjectMenu} 
        projects={projects}
        handleSelectProjectId={handleSelectProjectId}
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
