import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import SyncTodo from './components/sync-todo'
import AsyncTodo from './components/async-todo'

export default function App() {
	const router = createBrowserRouter([
		{
			path: '/',
			element: <Layout />,
			children: [
				{
					path: '/sync-todo',
					element: <SyncTodo />,
				},
				{
					path: '/async-todo',
					element: <AsyncTodo />,
				},
			],
		},
	])
	return <RouterProvider router={router} />
}
