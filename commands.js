import {
  getTodos,
  removeTask,
  addTask,
  updateTask,
  searchTask,
  completeTask,
  close,
} from './db.js'

export async function list() {
  try {
    const todos = await getTodos()
    if (todos.length === 0) {
      console.log('The to-do list is currently empty.')
    } else {
      printTodos(todos)
    }
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function searchingTask(task) {
  if (!task) {
    console.error(
      'The search command requires a search term. e.g. "./todo.js search \'buy\'"',
    )
    return
  }
  try {
    const todos = await searchTask(task)
    if (todos.length === 0) {
      console.log(`No tasks found matching: ${task}`)
    } else {
      printTodos(todos)
    }
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function deleteTodo(id) {
  if (!id) {
    console.error('The done command requires an ID. e.g. "./todo.js done 1"')
    return
  }
  try {
    await removeTask(id)
    console.log(`Task number ${id} has been deleted.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function addNewTask(todo) {
  if (!todo) {
    console.error(
      'The add command requires a task description. e.g. "./todo.js add \'buy milk\'"',
    )
    return
  }
  try {
    await addTask(todo)
    console.log(`The task: ${todo} has been added.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function updatingTask(id, todo) {
  if (!id || !todo) {
    console.error(
      'The update command requires an ID and a new task description. e.g. "./todo.js update 1 \'buy butter\'"',
    )
    return
  }
  try {
    await updateTask(id, todo)
    console.log(`Task number ${id} has been updated to: ${todo}.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function completedTask(id) {
  if (!id) {
    console.error(
      'The complete command requires an ID. e.g. "./todo.js complete 1"',
    )
    return
  }
  try {
    await completeTask(id)
    console.log(`Task number ${id} has been marked as complete.`)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

function printTodos(todos) {
  todos.forEach((todo) => {
    const status = todo.completed ? '[x]' : '[ ]'
    console.info(`${todo.id}: ${status} ${todo.task}`)
  })
}

function logError(err) {
  console.error('Uh oh!', err.message)
}
