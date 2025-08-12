import { createSlice } from '@reduxjs/toolkit'

const todoList = createSlice({
  name: 'todoList',
  initialState: {
    list: [
      {id: 1, title: '学习react', completed: false},
      {id: 2, title: '学习vue', completed: true}
    ]
  },
  reducers: {
    delTaskAction(state, action) {
      const id = action.payload
      state.list = state.list.filter(item => item.id !== id)
    },
    singleCheckAction(state, action) {
      const id = action.payload
      for (let item of state.list) {
        if (item.id === id) {
          item.completed = !item.completed
        }
      }
    },
    allCheckAction(state, action) {
      const checked = action.payload
      for (let item of state.list) {
        item.completed = checked
      }
    },
    addTaskAction(state, action) {
      const task = action.payload
      const item = {id: state.list.length ? state.list[state.list.length - 1].id + 1 : 1, title: task, completed: false}
      state.list.push(item)
    }
  }
})

const { delTaskAction, singleCheckAction, allCheckAction,addTaskAction } = todoList.actions
export { delTaskAction, singleCheckAction, allCheckAction, addTaskAction }

export default todoList.reducer
