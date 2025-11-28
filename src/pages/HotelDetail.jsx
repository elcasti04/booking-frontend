import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function HotelDetail() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [hotel, setHotel] = useState(null);
	const [form, setForm] = useState({
		name: '',
		email: '',
		date: '',
		nights: 1,
	});
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const load = async () => {
			try {
				const res = await axios.get(`http://localhost:3000/hotels/${id}`);
				setHotel(res.data);
			} catch (err) {
				console.error(err);
			}
		};
		load();
	}, [id]);

	const handleBooking = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			// 1) intentar crear usuario
			let userId = null;
			try {
				const createRes = await axios.post('http://localhost:3000/users', {
					name: form.name,
					email: form.email,
				});
				userId = createRes.data.id || createRes.data.ID || createRes.data.id;
			} catch (err) {
				// si falla por unique, intentar buscar usuario existente
				console.warn(
					'Crear usuario falló, intentando buscar por email...',
					err?.response?.data || err.message,
				);
				const all = await axios.get('http://localhost:3000/users');
				const found = all.data.find((u) => u.email === form.email);
				if (found) userId = found.id;
			}

			if (!userId) throw new Error('No se pudo obtener user id');

			// 2) crear reserva
			const bookRes = await axios.post('http://localhost:3000/bookings', {
				date: form.date,
				user_id: userId,
				hotel_id: id,
				nights: Number(form.nights) || 1,
			});

			alert('Reserva creada');
			navigate('/');
		} catch (err) {
			console.error(err);
			alert(
				'Error creando reserva: ' + (err?.response?.data?.error || err.message),
			);
		} finally {
			setLoading(false);
		}
	};

	if (!hotel) return <div className="container">Cargando hotel...</div>;

	return (
		<div className="container">
			<button onClick={() => navigate(-1)} className="btn">
				Volver
			</button>
			<h1>{hotel.name}</h1>
			<img
				src={
					hotel.ImageUrl ||
					hotel.imageUrl ||
					'https://via.placeholder.com/600x300'
				}
				alt={hotel.name}
				style={{ width: '100%', maxHeight: 400, objectFit: 'cover' }}
			/>
			<p>Estrellas: {hotel.stars}</p>
			<p>Ciudad: {hotel.city_id || hotel.city || 'N/A'}</p>

			<section style={{ marginTop: 20 }}>
				<h2>Reservar</h2>
				<form onSubmit={handleBooking}>
					<input
						placeholder="Tu nombre"
						value={form.name}
						onChange={(e) => setForm({ ...form, name: e.target.value })}
						required
					/>
					<input
						placeholder="Tu email"
						value={form.email}
						onChange={(e) => setForm({ ...form, email: e.target.value })}
						type="email"
						required
					/>
					<label>Fecha de entrada</label>
					<input
						type="date"
						value={form.date}
						onChange={(e) => setForm({ ...form, date: e.target.value })}
						required
					/>
					<label>Noches</label>
					<input
						type="number"
						min={1}
						value={form.nights}
						onChange={(e) => setForm({ ...form, nights: e.target.value })}
					/>
					<button className="btn" disabled={loading}>
						{loading ? 'Reservando...' : 'Reservar'}
					</button>
					{hotel.price && (
						<p style={{ marginTop: 8 }}>
							Total estimado:{' '}
							{new Intl.NumberFormat('es-CO', {
								style: 'currency',
								currency: 'COP',
							}).format((Number(form.nights) || 1) * hotel.price)}
						</p>
					)}
				</form>
			</section>
		</div>
	);
}
