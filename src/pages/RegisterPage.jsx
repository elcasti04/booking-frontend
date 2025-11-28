import { useState } from 'react';
import axios from 'axios';

export default function RegisterPage() {
	const [data, setData] = useState({
		name: '',
		email: '',
		password: '',
	});

	const register = async (e) => {
		e.preventDefault();
		try {
			const res = await axios.post('http://localhost:3000/auth/register', data);
			console.log('Registro OK:', res.data);
			alert('Usuario registrado correctamente');
			setData({ name: '', email: '', password: '' });
		} catch (err) {
			console.error(err?.response || err);
			alert(
				'Error al registrar: ' + (err?.response?.data?.message || err.message),
			);
		}
	};

	return (
		<div>
			<h1>Register</h1>

			<form onSubmit={register}>
				<input
					placeholder="Name"
					onChange={(e) => setData({ ...data, name: e.target.value })}
				/>
				<input
					placeholder="Email"
					onChange={(e) => setData({ ...data, email: e.target.value })}
				/>
				<input
					placeholder="Password"
					type="password"
					onChange={(e) => setData({ ...data, password: e.target.value })}
				/>
				<button>Register</button>
			</form>
		</div>
	);
}
