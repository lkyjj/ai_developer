import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

// 创建子模块
const questional = createSlice({
  name: 'questional',
  initialState: {
    questions: [],
    answersId: [] as number[]
  },
  reducers: {
    setQuestions(state, action) {
      state.questions = action.payload
    },
    setAnswersId(state, action: PayloadAction<number>) {
      state.answersId.push(action.payload)
    }
  }
})

export const { setQuestions, setAnswersId } = questional.actions

export default questional.reducer
