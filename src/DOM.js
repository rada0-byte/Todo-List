import { saveWorkspace } from "./storage.js";

export function renderTasks(project, workspace) {
  const taskList = document.querySelector("#task-list");
  taskList.replaceChildren();

  document.querySelector("#project-title").textContent =
    `${project.name} Tasks`;

  const tasks = project.getTasks();

  if (tasks.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.classList.add("empty-state");

    const icon = document.createElement("div");
    icon.classList.add("empty-state-icon");
    icon.textContent = "✓";

    const message = document.createElement("h3");
    message.textContent = "No tasks yet";

    const description = document.createElement("p");
    description.textContent =
      "You don't have any tasks yet. Add a task to get started.";

    const createButton = document.createElement("button");
    createButton.textContent = "+ Create your first task";
    createButton.addEventListener("click", () => {
      document.querySelector("#task-modal").style.display = "flex";
    });

    emptyState.append(icon, message, description, createButton);
    taskList.appendChild(emptyState);

    return;
  }

  tasks.forEach((task) => {
    const taskElement = document.createElement("div");
    taskElement.classList.add("task-item");
    taskElement.classList.toggle("completed", task.completed);
    const taskTitle = document.createElement("h3");
    taskTitle.textContent = task.title;
    taskElement.appendChild(taskTitle);

    const taskDescription = document.createElement("p");
    taskDescription.textContent = task.description;
    taskElement.appendChild(taskDescription);

    const taskDetails = document.createElement("div");
    taskDetails.classList.add("task-details");

    const dueDate = document.createElement("span");
    dueDate.textContent = task.dueDate;

    const priorityBadge = document.createElement("span");
    priorityBadge.textContent = task.priority;
    priorityBadge.classList.add("priority-badge", `priority-${task.priority}`);

    taskDetails.append(dueDate, priorityBadge);
    taskElement.appendChild(taskDetails);

    const taskCheckbox = document.createElement("input");
    taskCheckbox.type = "checkbox";
    taskCheckbox.checked = task.completed;
    taskCheckbox.addEventListener("change", () => {
      task.completed = taskCheckbox.checked;
      taskElement.classList.toggle("completed", task.completed);
      saveWorkspace(workspace);
    });
    taskElement.appendChild(taskCheckbox);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-task-btn");
    deleteButton.addEventListener("click", () => {
      const confirmed = confirm(
        `Are you sure you want to delete "${task.title}"?`,
      );

      if (confirmed) {
        project.deleteTask(task);
        saveWorkspace(workspace);
        renderTasks(project, workspace);
      }
    });
    taskElement.appendChild(deleteButton);

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-task-btn");
    editButton.addEventListener("click", () => {
      const newTitle = prompt("Enter new task title:", task.title);
      const newDescription = prompt(
        "Enter new task description:",
        task.description,
      );
      const newDueDate = prompt("Enter new due date:", task.dueDate);
      const newPriority = prompt(
        "Enter new priority (low, medium, high):",
        task.priority,
      );
      const priority = newPriority?.trim().toLowerCase();
      if (
        newTitle?.trim() &&
        newDescription?.trim() &&
        newDueDate?.trim() &&
        ["low", "medium", "high"].includes(priority)
      ) {
        task.updateTask({
          title: newTitle.trim(),
          description: newDescription.trim(),
          dueDate: newDueDate.trim(),
          priority,
        });
        renderTasks(project, workspace);
        saveWorkspace(workspace);
      }
    });
    taskElement.appendChild(editButton);
    taskList.appendChild(taskElement);
  });
}

export function renderProjects(workspace, currentProject, onProjectSelect) {
  const projectList = document.querySelector("#project-list");

  projectList.replaceChildren();

  const projects = workspace.getProjects();

  projects.forEach((project) => {
    const projectElement = document.createElement("div");

    projectElement.classList.add("project-item");
    projectElement.classList.toggle("active", project.id === currentProject.id);
    projectElement.textContent = project.name;
    projectElement.addEventListener("click", () => {
      onProjectSelect(project);
    });

    projectList.appendChild(projectElement);

    const deleteProjectButton = document.createElement("button");
    deleteProjectButton.textContent = "x";
    deleteProjectButton.addEventListener("click", (e) => {
      e.stopPropagation();

      if (workspace.projects.length <= 1) {
        alert("You must keep at least one project!");
        return;
      }

      const confirmed = confirm(
        `Are you sure you want to delete "${project.name}"?`,
      );

      if (!confirmed) return;

      workspace.deleteProject(project.id);
      saveWorkspace(workspace);

      if (currentProject.id === project.id) {
        onProjectSelect(workspace.getProjects()[0]);
      } else {
        renderProjects(workspace, currentProject, onProjectSelect);
      }
    });

    projectElement.appendChild(deleteProjectButton);
  });
}
