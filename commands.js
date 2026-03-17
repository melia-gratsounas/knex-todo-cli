import { getTodos, deleteTodo, addTodo, updateTodo, close } from './db.js'

export async function list() {
  try {
    const todos = await getTodos()
    printTodos(todos)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function done(id) {
  try {
    await deleteTodo(id)
    console.log(`Task number ${id} has been deleted.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function add(todo) {
  try {
    await addTodo(todo)
    console.log(`The task: ${todo} has been added.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function update(id, todo) {
  try {
    await updateTodo(id, todo)
    console.log(`Task number ${id} has been updated to: ${todo}.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

function printTodos(todos) {
  todos.forEach((todo) => {
    console.info(`${todo.id}: ${todo.task}`)
  })
}

function logError(err) {
  console.error('Uh oh!', err.message)
}
