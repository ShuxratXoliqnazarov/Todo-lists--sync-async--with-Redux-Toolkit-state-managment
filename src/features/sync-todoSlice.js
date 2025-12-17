import { createSlice } from '@reduxjs/toolkit'

export const syncSlice = createSlice({
	name: 'syncTodo',
	initialState: {
		data: [
			{
				id: 1,
				name: 'Ali',
				status: true,
			},
			{
				id: 2,
				name: 'Abu',
				status: false,
			},
			{
				id: 3,
				name: 'Baxa',
				status: true,
			},
		],
		counter: 0,
	},
	reducers: {
		deleteUser: (state, action) => {
			state.data = state.data.filter(el => el.id != action.payload)
		},
		check: (state, action) => {
			state.data = state.data.map(el =>
				el.id == action.payload ? { ...el, status: !el.status } : el
			)
		},
		addUser: (state, action) => {
			state.data = [...state.data, action.payload]
		},
		editUser: (state, action) => {
			state.data = state.data.map(el =>
				el.id == action.payload.id ? action.payload : el
			)
		},
	},
})

export default syncSlice.reducer
export const { deleteUser, check, addUser, editUser } = syncSlice.actions
