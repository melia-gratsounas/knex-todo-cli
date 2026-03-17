import knexfile from './knexfile.js'
import knex from 'knex'

const db = knex(knexfile.development)

export function getTodos() {
  return db('todos').select()
}

//get Todos by ID
export async function getTodosbyId(id){
  return db('todos').select().where('id', id).first()
}

// Your DB functions go here
export function close() {
  db.destroy()
}

export function removeTask(id) {
  console.log(id)
  return db('todos').where('id', id).del()
}

export function addTask(task) {
  return db('todos').insert(task)
}

export function updateTask(id, task) {
  return db('todos').where('id', id).update(task)
}

export function searchTask(task) {
  return db('todos').whereLike('task', `%${task}%`)
}

export function completeTask(id) {
  return db('todos').update({ completed: 1 }).where('id', id)
}
