import Task from '../models/Task.js';
export function listTasks(search = '') {
  const query = search ? { $or: ['title', 'description'].map(field => ({ [field]: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } })) } : {};
  return Task.find(query).sort({ createdAt: -1 });
}
export const createTask = data => Task.create(data);
export const updateTask = (id, data) => Task.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const deleteTask = id => Task.findByIdAndDelete(id);
