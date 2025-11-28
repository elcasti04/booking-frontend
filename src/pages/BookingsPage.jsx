import { useEffect, useState } from 'react';
import axios from 'axios';

export default function BookingsPage() {
	const [bookings, setBookings] = useState([]);
	const [form, setForm] = useState({
		userId: '',
		roomId: '',
		checkIn: '',
		checkOut: '',
	});

	useEffect(() => {
		loadBookings();
	}, []);

	async function loadBookings() {
		const res = await axios.get('http://localhost:3000/bookings');
		setBookings(res.data);
	}

	const createBooking = async (e) => {
		e.preventDefault();
		await axios.post('http://localhost:3000/bookings', form);
		loadBookings();
	};

	const deleteBooking = async (id) => {
		await axios.delete(`http://localhost:3000/bookings/${id}`);
		loadBookings();
	};

	return (
		<div>
			<h1>Bookings</h1>

			<form onSubmit={createBooking}>
				<input
					placeholder="User ID"
					onChange={(e) => setForm({ ...form, userId: e.target.value })}
				/>
				<input
					placeholder="Room ID"
					onChange={(e) => setForm({ ...form, roomId: e.target.value })}
				/>
				<input
					type="date"
					onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
				/>
				<input
					type="date"
					onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
				/>
				<button>Create</button>
			</form>

			<ul>
				{bookings.map((b) => (
					<li key={b.id}>
						Booking #{b.id} - User {b.userId}
						<button onClick={() => deleteBooking(b.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
