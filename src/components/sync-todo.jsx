import { Button, Checkbox, Input, Modal, Select, Space, Table, Tag } from 'antd'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
	addUser,
	check,
	deleteUser,
	editUser,
} from '../features/sync-todoSlice'
export default function SyncTodo() {
	const datas = useSelector(state => state.syncTodo.data)

	const dispatch = useDispatch()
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
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			render: status => {
				const color = status ? 'green' : 'volcano'
				const text = status ? 'Active' : 'Inactive'
				return <Tag color={color}>{text}</Tag>
			},
		},
		{
			title: 'Action',
			key: 'action',
			render: (_, record) => (
				<Space size='middle'>
					<Checkbox
						checked={record.status}
						onClick={() => dispatch(check(record.id))}
					/>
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
	const [status, setStatus] = useState(null)

	function handleAdd() {
		let newUser = {
			id: Date.now(),
			name,
			status,
		}
		dispatch(addUser(newUser))
		setIsModalOpen(false)
		setName('')
		setStatus(null)
	}

	// Edit

	const [editModal, setEditModal] = useState(false)
	const [editName, setEditName] = useState('')
	const [idx, setIdx] = useState(null)
	const [editStatus, setEditStatus] = useState(null)

	function handleEdit(user) {
		setEditModal(true)
		setEditName(user.name)
		setEditStatus(user.status)
		setIdx(user.id)
	}

	function edit() {
		let upd = {
			id: idx,
			name: editName,
			status: editStatus,
		}

		dispatch(editUser(upd))
		setEditModal(false)
		setEditName('')
		setEditStatus(null)
		setIdx(null)
	}

	return (
		<>
			<h1 style={{ marginLeft: '70px' }}>Sync Todo</h1>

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
				dataSource={datas}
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
					<Select
						value={status}
						onChange={value => setStatus(value)}
						defaultValue='Status'
						style={{ width: 120 }}
						allowClear
						options={[
							{ value: true, label: 'Active' },
							{ value: false, label: 'Inactive' },
						]}
						placeholder='Status'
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
					<Select
						value={editStatus}
						onChange={value => setEditStatus(value)}
						defaultValue='Status'
						style={{ width: 120 }}
						allowClear
						options={[
							{ value: true, label: 'Active' },
							{ value: false, label: 'Inactive' },
						]}
						placeholder='Status'
					/>
				</div>
			</Modal>
		</>
	)
}
