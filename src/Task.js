function createTask(title, description, dueDate, priority) {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    priority,
    completed: false,
    toggleComplete() {
      this.completed = !this.completed;
    },
    updateTask(updates) {
      const { title, description, dueDate, priority } = updates;

      if (title !== undefined) this.title = title;
      if (description !== undefined) this.description = description;
      if (dueDate !== undefined) this.dueDate = dueDate;
      if (priority !== undefined) this.priority = priority;
    },
  };
}
// const task1 = createTask(
//   "Study JavaScript",
//   "Revise objects",
//   "2026-12-05",
//   "high",
// );

// task1.toggleComplete();

// console.log(task1.completed); // true

export default createTask;
