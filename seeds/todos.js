/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('todos').del()
  await knex('todos').insert([
    {
      id: 1,
      task: 'Finish assignments',
      completed: false,
    },
    {
      id: 2,
      task: 'Brush teeth',
      completed: false,
    },
    {
      id: 3,
      task: 'Fold washing',
      completed: false,
    },
    {
      id: 4,
      task: 'Unload dishwasher',
      completed: false,
    },
    {
      id: 5,
      task: 'Take rubbish out',
      completed: false,
    },
    {
      id: 6,
      task: 'Clean car',
      completed: false,
    }
  ])
}
