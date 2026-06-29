import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import CreateProjectMenu from "./components/CreateProjectMenu";
import Project from "./components/Project";
import img from "./assets/no-projects.png"

function App() {
  const [displayCreateProject, setDisplayCreateProject] = useState(false);

  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("pm_projects");
    if (savedProjects) {
      return JSON.parse(savedProjects);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("pm_projects", JSON.stringify(projects));
  }, [projects]);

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
        deadline: projectData.deadline,
        tasks: []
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

  function handleProjectEdit(updatedData) {
    setProjects(prev => {
      return prev.map(project => {
        if (project.id === updatedData.id) {
          return {
            ...project,
            title: updatedData.title,
            description: updatedData.description,
            deadline: updatedData.deadline
          };
        }
        return project; 
      });
    });
  }

  function handleProjectDelete(id) {
    setProjects(prev => {
      return prev.filter(p => p.id !== id);
    });
    setSelectedProjectId(null);
  }

  function handleAddTask(projectId, taskTitle, taskPriority) {
    setProjects(prev => {
      return prev.map(project => {
        if (project.id === projectId) {
          const newTask = {
            id: crypto.randomUUID(),
            title: taskTitle,
            priority: taskPriority,
            status: "pending",
            createdAt: new Date().toISOString()
          };
          return { ...project, tasks: [...project.tasks, newTask] };
        }
        return project;
      });
    });
  }

  function handleTaskCompletion(projectId, taskId) {
    setProjects(prev => {
      return prev.map(project => {
          if (project.id === projectId) {
            return {
              ...project,
              tasks: project.tasks.map(task => {
                if (task.id === taskId) {
                  return { ...task, status: "completed" };
                }
                return task;
              })
            };
          }
          return project;
      });
    });
  }

  return (
    <div className="h-screen flex bg-stone-50 text-stone-800 antialiased">
      <Sidebar 
        handleAddProjectMenu={handleAddProjectMenu} 
        projects={projects}
        handleSelectProjectId={handleSelectProjectId}
      />
      
      <main className="flex-1 overflow-y-auto px-8 py-16 flex flex-col items-center">
        {!displayCreateProject && !selectedProjectId && (
          <div className="text-center mt-24 space-y-4 max-w-sm flex flex-col items-center">
            <img src={img} alt="No project image"/>
            <h2 className="text-2xl font-bold text-stone-700">No Project Selected</h2>
            <p className="text-stone-500 text-sm leading-relaxed">
              Select an existing project from the sidebar list or get started by creating a brand-new workspace.
            </p>
            <button 
              onClick={handleAddProjectMenu} 
              className="mt-2 px-4 py-2 text-sm font-semibold text-stone-100 bg-stone-800 hover:bg-stone-700 rounded-lg transition-all shadow-sm"
            >
              + Create New Project
            </button>
          </div>
        )}

        {displayCreateProject && (
          <CreateProjectMenu onCancel={handleCancelClick} onSave={handleSaveClick}/>
        )}
        
        {selectedProjectId && getProject() && (
          <Project 
            project={getProject()}
            onSaveEdit={handleProjectEdit}
            onDelete={handleProjectDelete}
            onAddTask={handleAddTask}
            onTaskComplete={handleTaskCompletion}
          />
        )}
      </main>
    </div>
  );
}

export default App;
