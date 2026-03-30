import knexfile from './knexfile.js'
import knex from 'knex'

const db = knex(knexfile.development)

export function getTodos() {
  return db('todos').select()
}

export function getTodosById(id) {
  return db('todos').where('id', id).first()
}

export function removeTask(id) {
  return db('todos').where('id', id).del()
}

export function addTask(task) {
  return db('todos').insert({
    task: task,
    completed: 0,
  })
}

export function updateTask(id, task) {
  return db('todos').where('id', id).update({
    task: task,
  })
}

export function searchTask(task) {
  return db('todos').where('task', 'like', `%${task}%`)
}

export function completeTask(id) {
  return db('todos').where('id', id).update({
    completed: 1,
  })
}

export function close() {
  return db.destroy()
}
