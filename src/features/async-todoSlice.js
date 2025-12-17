import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export const getData = createAsyncThunk('asyncTodo/getData', async () => {
	try {
		let { data } = await axios.get(
			'https://to-dos-api.softclub.tj/api/categories'
		)
		// console.log('data:', data.data)
		return data.data
	} catch (error) {
		console.log(error)
	}
})

export const deleteUser = createAsyncThunk(
	'asyncTodo/deleteUser',
	async (id, { dispatch }) => {
		try {
			await axios.delete(
				`https://to-dos-api.softclub.tj/api/categories?id=${id}`
			)
			dispatch(getData())
		} catch (error) {
			console.log(error)
		}
	}
)

export const addUser = createAsyncThunk(
	'asyncTodo/addUser',
	async (newUser, { dispatch }) => {
		try {
			await axios.post('https://to-dos-api.softclub.tj/api/categories', newUser)
			dispatch(getData())
		} catch (error) {
			console.log(error)
		}
	}
)

export const editUser = createAsyncThunk(
	'asyncTodo/editUser',
	async (upd, { dispatch }) => {
		try {
			await axios.put('https://to-dos-api.softclub.tj/api/categories', upd)
			dispatch(getData())
		} catch (error) {
			console.log(error) 
		}
	}
)

export const asyncSlice = createSlice({
	name: 'asyncTodo',
	initialState: {
		data: [],
	},
	reducers: {},
	extraReducers: builder => {
		builder.addCase(getData.fulfilled, (state, action) => {
			state.data = action.payload
		})
	},
})

export default asyncSlice.reducer
