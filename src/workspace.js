import createProject from "./project.js";

function createWorkspace() {
  const defaultProject = createProject("Inbox");
  return {
    projects: [defaultProject],

    addProject(name) {
      const newProject = createProject(name);
      this.projects.push(newProject);
    },
    deleteProject(projectId) {
      this.projects = this.projects.filter((current) => {
        return current.id === defaultProject.id || current.id !== projectId;
      });
    },
    getProject(projectId) {
      return this.projects.find((item) => item.id === projectId);
    },
    getProjects() {
      return [...this.projects];
    },
  };
}

export default createWorkspace;
