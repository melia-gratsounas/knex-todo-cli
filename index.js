import * as db from './db.js'

//console.log('This is my index file')

//get todos by id
//console.log(await db.getTodosbyId())

//remove task
//console.log(await db.removeTask())

//add task
//console.log(await db.addTask())

//update task
console.log(await db.updateTask())

//search task
//console.log(await db.searchTask())

//complete task
//console.log(await db.completeTask())

await db.close()