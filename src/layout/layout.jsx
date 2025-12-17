import { MoonFilled, SunOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useContext, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { ThemeContext } from '../context/theme-context'

export default function Layout() {
	const [active, setActive] = useState(1)
	const { theme, toggleTheme } = useContext(ThemeContext)
	return (
		<>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'end',
					gap: '120px',
				}}
			>
				<h1 style={{ textAlign: 'center' }}>
					Todo lists with Redux-Toolkit state managment
				</h1>
				<div style={{ marginTop: '15px' }}>
					<Button
						style={{
							border: 'none',
						}}
						color='default'
						type='text'
						onClick={() => toggleTheme()}
					>
						{theme == 'light' ? (
							<MoonFilled style={{ fontSize: '32px' }} />
						) : (
							<SunOutlined style={{ color: 'white', fontSize: '32px' }} />
						)}
					</Button>
				</div>
			</div>

			<div
				style={{
					display: 'flex',
					justifyContent: 'center',
				}}
			>
				<div
					style={{
						display: 'flex',
						justifyContent: 'center',
						gap: '20px',
					}}
					className='main-box'
				>
					<Link to={'/sync-todo'}>
						<button style={{ fontSize: '20px' }} onClick={() => setActive(1)}>
							Sync todo
						</button>
					</Link>
					<Link to={'/async-todo'}>
						<button style={{ fontSize: '20px' }} onClick={() => setActive(2)}>
							Async todo
						</button>
					</Link>

					<div
						className='indicator'
						style={{
							transform: active === 1 ? 'translateX(30%)' : 'translateX(200%)',
						}}
					/>
				</div>
			</div>

			<Outlet />
		</>
	)
}
