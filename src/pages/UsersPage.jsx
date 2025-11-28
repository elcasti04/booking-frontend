import { useEffect, useState } from 'react';
import axios from 'axios';

export default function UsersPage() {
	const [users, setUsers] = useState([]);
	const [form, setForm] = useState({ name: '', email: '' });

	useEffect(() => {
		loadUsers();
	}, []);
	console.log(UsersPage);

	async function loadUsers() {
		const res = await axios.get('http://localhost:3000/users');
		setUsers(res.data);
	}

	const createUser = async (e) => {
		e.preventDefault();
		await axios.post('http://localhost:3000/users', form);
		loadUsers();
	};

	const deleteUser = async (id) => {
		await axios.delete(`http://localhost:3000/users/${id}`);
		loadUsers();
	};

	return (
		<div>
			<h1>Users</h1>

			<form onSubmit={createUser}>
				<input
					placeholder="Name"
					onChange={(e) => setForm({ ...form, name: e.target.value })}
				/>
				<input
					placeholder="Email"
					onChange={(e) => setForm({ ...form, email: e.target.value })}
				/>
				<button>Create</button>
			</form>

			<ul>
				{users.map((u) => (
					<li key={u.id}>
						{u.name} - {u.email}
						<button onClick={() => deleteUser(u.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
