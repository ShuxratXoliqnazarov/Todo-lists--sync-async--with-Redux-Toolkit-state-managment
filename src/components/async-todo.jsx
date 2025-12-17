import { Button, Input, Modal, Space, Table } from 'antd'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
	addUser,
	deleteUser,
	editUser,
	getData,
} from '../features/async-todoSlice'

export default function AsyncTodo() {
	const data = useSelector(state => state.asyncTodo.data)

	const columns = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
		},
		{
			title: 'Name',
			dataIndex: 'name',
			key: 'name',
			render: text => <a>{text}</a>,
		},
		{
			title: 'Action',
			key: 'action',
			render: (_, record) => (
				<Space size='middle'>
					{/* <Checkbox /> */}
					<Button
						danger
						type='primary'
						onClick={() => dispatch(deleteUser(record.id))}
					>
						Delete
					</Button>
					<Button type='primary' onClick={() => handleEdit(record)}>
						Edit
					</Button>
				</Space>
			),
		},
	]

	// Add
	const [isModalOpen, setIsModalOpen] = useState(false)
	const showModal = () => {
		setIsModalOpen(true)
	}
	const handleCancel = () => {
		setIsModalOpen(false)
		setEditModal(false)
	}

	const [name, setName] = useState('')

	function handleAdd() {
		let newUser = {
			name,
		}

		setIsModalOpen(false)
		setName('')
		dispatch(addUser(newUser))
	}

	// Edit

	const [editModal, setEditModal] = useState(false)
	const [editName, setEditName] = useState('')
	const [idx, setIdx] = useState(null)

	function handleEdit(user) {
		setEditModal(true)
		setEditName(user.name)
		setIdx(user.id)
	}

	function edit() {
		let upd = {
			id: idx,
			name: editName,
		}

		dispatch(editUser(upd))
		setEditModal(false)
		setEditName('')
		setIdx(null)
	}

	const dispatch = useDispatch()
	useEffect(() => {
		dispatch(getData())
	}, [])
	return (
		<>
			<h1 style={{ marginLeft: '70px' }}>Async todo</h1>

			<Button
				onClick={showModal}
				type='primary'
				style={{
					marginLeft: '86%',
					backgroundColor: '#25b864',
					fontWeight: 'bold',
				}}
			>
				Add New User
			</Button>
			<Table
				columns={columns}
				dataSource={data}
				rowKey='id'
				style={{ width: '90%', margin: 'auto', marginTop: '50px' }}
			/>

			{/*Add */}

			<Modal
				title='Add new user'
				closable={{ 'aria-label': 'Custom Close Button' }}
				open={isModalOpen}
				onOk={handleAdd}
				onCancel={handleCancel}
			>
				<div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
					<Input
						placeholder='Name...'
						variant='filled'
						value={name}
						onChange={e => setName(e.target.value)}
					/>
				</div>
			</Modal>

			{/* Edit */}

			<Modal
				title='Edit user'
				closable={{ 'aria-label': 'Custom Close Button' }}
				open={editModal}
				onOk={edit}
				onCancel={handleCancel}
			>
				<div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
					<Input
						placeholder='Name...'
						variant='filled'
						value={editName}
						onChange={e => setEditName(e.target.value)}
					/>
				</div>
			</Modal>
		</>
	)
}
