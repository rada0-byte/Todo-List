import createWorkspace from "./workspace.js";
import createProject from "./project.js";
import createTask from "./Task.js";

function saveWorkspace(workspace) {
  const projects = workspace.getProjects();

  const workspaceData = projects.map((project) => {
    return {
      id: project.id,
      name: project.name,
      tasks: project.getTasks().map((task) => {
        return {
          id: task.id,
          title: task.title,
          description: task.description,
          dueDate: task.dueDate,
          priority: task.priority,
          completed: task.completed,
        };
      }),
    };
  });

  localStorage.setItem(
    "workspace",
    JSON.stringify({
      projects: workspaceData,
    }),
  );
}

function loadWorkspace() {
  const savedWorkspace = localStorage.getItem("workspace");

  if (!savedWorkspace) return null;

  const parsedWorkspace = JSON.parse(savedWorkspace);
  const loadedWorkspace = createWorkspace();

  // Remove the automatically created Inbox.
  // We'll restore all projects from saved data instead.
  loadedWorkspace.projects = [];

  parsedWorkspace.projects.forEach((projectData) => {
    const project = createProject(projectData.name);
    project.id = projectData.id;

    projectData.tasks.forEach((taskData) => {
      const task = createTask(
        taskData.title,
        taskData.description,
        taskData.dueDate,
        taskData.priority,
      );

      task.id = taskData.id;
      task.completed = taskData.completed;

      project.addTask(task);
    });

    loadedWorkspace.projects.push(project);
  });

  return loadedWorkspace;
}
export { saveWorkspace, loadWorkspace };
