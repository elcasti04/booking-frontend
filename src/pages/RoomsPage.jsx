import { useEffect, useState } from 'react';
import axios from 'axios';

export default function HotelsPage() {
	const [hotels, setHotels] = useState([]);
	const [form, setForm] = useState({ name: '', cityId: '' });

	useEffect(() => {
		loadHotels();
	}, []);

	async function loadHotels() {
		const res = await axios.get('http://localhost:3000/hotels');
		setHotels(res.data);
	}

	const createHotel = async (e) => {
		e.preventDefault();
		await axios.post('http://localhost:3000/hotels', form);
		loadHotels();
	};

	const deleteHotel = async (id) => {
		await axios.delete(`http://localhost:3000/hotels/${id}`);
		loadHotels();
	};

	return (
		<div>
			<h1>Hotels</h1>

			<form onSubmit={createHotel}>
				<input
					placeholder="Hotel name"
					onChange={(e) => setForm({ ...form, name: e.target.value })}
				/>
				<input
					placeholder="City ID"
					onChange={(e) => setForm({ ...form, cityId: e.target.value })}
				/>
				<button>Create</button>
			</form>

			<ul>
				{hotels.map((h) => (
					<li key={h.id}>
						{h.name}
						<button onClick={() => deleteHotel(h.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
