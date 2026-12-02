import * as service from '../services/taskService.js';
function validate(body, creating = false) {
  const data = {};
  for (const key of ['title', 'description', 'status']) {
    if (body[key] !== undefined) {
      if (typeof body[key] !== 'string') throw Object.assign(new Error(`${key} must be text`), { status: 400 });
      data[key] = body[key].trim();
    }
  }
  if ((creating || 'title' in data) && !data.title) throw Object.assign(new Error('Title is required'), { status: 400 });
  if (!Object.keys(data).length) throw Object.assign(new Error('No task details supplied'), { status: 400 });
  return data;
}
export async function getTasks(req, res) {
  res.json(await service.listTasks(String(req.query.search || '')));
}
export async function addTask(req, res) {
  res.status(201).json(await service.createTask(validate(req.body, true)));
}
export async function editTask(req, res) {
  const task = await service.updateTask(req.params.id, validate(req.body));
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
}
export async function changeStatus(req, res) {
  const task = await service.updateTask(req.params.id, validate({ status: req.body.status }));
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
}
export async function removeTask(req, res) {
  const task = await service.deleteTask(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
}
