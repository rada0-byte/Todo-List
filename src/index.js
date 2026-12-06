import createWorkspace from "./workspace.js";
import createTask from "./Task.js";
import { renderTasks, renderProjects } from "./DOM.js";
import { saveWorkspace, loadWorkspace } from "./storage.js";
import "./styles.css";

let workspace = createWorkspace();
let currentProject = workspace.getProjects()[0];

const addTaskButton = document.querySelector("#add-task-btn");
const taskModal = document.querySelector("#task-modal");
const closeTaskModalButton = document.querySelector("#close-task-modal");
const taskForm = document.querySelector("#task-form");

closeTaskModalButton.addEventListener("click", () => {
  taskModal.style.display = "none";
});

addTaskButton.addEventListener("click", () => {
  taskModal.style.display = "flex";
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskTitle = document.querySelector("#task-title").value;
  const taskDescription = document.querySelector("#task-description").value;
  const taskDueDate = document.querySelector("#task-due-date").value;
  const taskPriority = document.querySelector("#task-priority").value;

  if (
    taskTitle?.trim() &&
    taskDescription?.trim() &&
    taskDueDate?.trim() &&
    ["low", "medium", "high"].includes(taskPriority)
  ) {
    const task = createTask(
      taskTitle.trim(),
      taskDescription.trim(),
      taskDueDate.trim(),
      taskPriority,
    );

    currentProject.addTask(task);
    saveWorkspace(workspace);
    renderTasks(currentProject, workspace);
    taskModal.style.display = "none";
    taskForm.reset();
  }
});

const addProjectButton = document.querySelector("#add-project-btn");

function selectProject(project) {
  currentProject = project;
  renderProjects(workspace, currentProject, selectProject);
  renderTasks(currentProject, workspace);
}

addProjectButton.addEventListener("click", () => {
  const projectName = prompt("Enter project name:");

  if (projectName?.trim()) {
    workspace.addProject(projectName.trim());
    saveWorkspace(workspace);
    renderProjects(workspace, currentProject, selectProject);
  }
});

const loadedWorkspace = loadWorkspace();

if (loadedWorkspace) {
  workspace = loadedWorkspace;
}

// example task for the inbox project
const inbox = workspace.getProjects()[0];

// inbox.addTask(
//   createTask("Study JavaScript", "Example Task", "2026-12-05", "high"),
// );

renderTasks(inbox);

currentProject = workspace.getProjects()[0];

renderProjects(workspace, currentProject, selectProject);
renderTasks(currentProject, workspace);
