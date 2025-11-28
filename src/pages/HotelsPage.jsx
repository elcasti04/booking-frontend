import { useEffect, useState } from 'react';
import axios from 'axios';

export default function CitiesPage() {
	const [cities, setCities] = useState([]);
	const [form, setForm] = useState({
		name: '',
		country: '',
		countryId: '',
	});

	useEffect(() => {
		loadCities();
	}, []);

	async function loadCities() {
		const res = await axios.get('http://localhost:3000/cities');
		setCities(res.data);
	}

	const createCity = async (e) => {
		e.preventDefault();
		await axios.post('http://localhost:3000/cities', form);
		loadCities();
	};

	const deleteCity = async (id) => {
		await axios.delete(`http://localhost:3000/cities/${id}`);
		loadCities();
	};

	return (
		<div>
			<h1>Cities</h1>

			<form onSubmit={createCity}>
				<input
					placeholder="City name"
					onChange={(e) => setForm({ ...form, name: e.target.value })}
				/>
				<input
					placeholder="Country"
					onChange={(e) => setForm({ ...form, country: e.target.value })}
				/>
				<input
					placeholder="Country ID"
					onChange={(e) => setForm({ ...form, countryId: e.target.value })}
				/>
				<button>Create</button>
			</form>

			<ul>
				{cities.map((c) => (
					<li key={c.id}>
						{c.name} - {c.country}
						<button onClick={() => deleteCity(c.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
