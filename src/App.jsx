import { useState } from "react";
import Sidebar from "./components/Sidebar";
import CreateProjectMenu from "./components/CreateProjectMenu";
import Project from "./components/Project";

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
          return {
            ...project,
            tasks: [...project.tasks, newTask]
          };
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
                  return { 
                    ...task, 
                    status: "completed" 
                  }; 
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
    <>
      <h1 className="my-8 text-center text-5xl font-bold">Project Manager</h1>
      <Sidebar 
        handleAddProjectMenu={handleAddProjectMenu} 
        projects={projects}
        handleSelectProjectId={handleSelectProjectId}
      />
      <main>
        {displayCreateProject && (
          <CreateProjectMenu 
            onCancel={handleCancelClick} 
            onSave={handleSaveClick}
          />
        )}
        {selectedProjectId && (
          <Project 
            project={getProject()}
            onSaveEdit={handleProjectEdit}
            onDelete={handleProjectDelete}
            onAddTask={handleAddTask}
            onTaskComplete={handleTaskCompletion}
          />
        )}
      </main>
    </>
  );
}

export default App;
