import createProject from "./project.js";
import createWorkspace from "./workspace.js";
import createTask from "./Task.js";
import "./styles.css";

const workspace = createWorkspace();
let currentProject = workspace.getProjects()[0];
// workspace.getProjects();
// workspace.addProject("University");
// console.log(workspace.getProjects());

// const task1 = createTask(
//   "Study JavaScript",
//   "Revise objects",
//   "2026-12-05",
//   "high",
// );

// console.log(task1);

// const university = workspace
//   .getProjects()
//   .find((project) => project.name === "University");
// university.addTask(task1);
// console.log(university.getTasks());

function renderProjects() {
  const projectList = document.querySelector("#project-list");

  projectList.replaceChildren();

  const projects = workspace.getProjects();

  projects.forEach((project) => {
    const projectElement = document.createElement("div");

    projectElement.classList.add("project-item");
    projectElement.textContent = project.name;
    projectElement.addEventListener("click", () => {
      currentProject = project;
      document.querySelector("#project-title").textContent = project.name;

      renderTasks(currentProject);
    });

    projectList.appendChild(projectElement);
  });
}
function renderTasks(project) {
  const taskList = document.querySelector("#task-list");
  taskList.replaceChildren();
  project.getTasks().forEach((task) => {
    const taskElement = document.createElement("div");
    taskElement.classList.add("task-item");
    taskElement.classList.toggle("completed", task.completed);
    const taskTitle = document.createElement("h3");
    taskTitle.textContent = task.title;
    taskElement.appendChild(taskTitle);

    const taskDescription = document.createElement("p");
    taskDescription.textContent = task.description;
    taskElement.appendChild(taskDescription);

    const taskDetails = document.createElement("p");
    taskDetails.textContent = `${task.dueDate} - ${task.priority}`;
    taskElement.appendChild(taskDetails);
    taskList.appendChild(taskElement);

    const taskCheckbox = document.createElement("input");
    taskCheckbox.type = "checkbox";
    taskCheckbox.checked = task.completed;
    taskCheckbox.addEventListener("change", () => {
      task.completed = taskCheckbox.checked;
      taskElement.classList.toggle("completed", task.completed);
    });
    taskElement.appendChild(taskCheckbox);
  });
}

const addProjectButton = document.querySelector("#add-project-btn");
addProjectButton.addEventListener("click", () => {
  const projectName = prompt("Enter project name:");
  if (projectName?.trim()) {
    workspace.addProject(projectName.trim());
    renderProjects();
  }
});
// added the trim() method to remove any leading or trailing whitespace from the project name before adding it to the workspace.
//  This ensures that the project name is valid and not just empty spaces.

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
    renderTasks(currentProject);
    taskModal.style.display = "none";
    taskForm.reset();
  }
});

const inbox = workspace.getProjects()[0];

inbox.addTask(
  createTask("Study JavaScript", "Revise objects", "2026-12-05", "high"),
);

renderTasks(inbox);

workspace.addProject("University");
workspace.addProject("Personal");

const university = workspace
  .getProjects()
  .find((project) => project.name === "University");

university.addTask(
  createTask("Study JavaScript", "Revise objects", "2026-12-05", "high"),
);

renderProjects();
renderTasks(currentProject);
