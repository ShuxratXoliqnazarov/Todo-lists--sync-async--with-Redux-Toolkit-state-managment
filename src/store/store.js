import { configureStore } from '@reduxjs/toolkit'
import syncSlice from '../features/sync-todoSlice'
import asyncSlice from '../features/async-todoSlice'

export const Store = configureStore({
	reducer: {
		syncTodo: syncSlice,
		asyncTodo: asyncSlice,
	},
})
