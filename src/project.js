function createProject(name) {
  return {
    name: name,
    id: crypto.randomUUID(),
    tasks: [],

    addTask(task) {
      this.tasks.push(task);
    },
    deleteTask(task) {
      this.tasks = this.tasks.filter((current) => current.id !== task.id);
    },

    getTask(taskId) {
      return this.tasks.find((item) => taskId === item.id);
    },
    getTasks() {
      return [...this.tasks];
    },
    renameProject(newName) {
      this.name = newName;
    },
  };
}
export default createProject;
