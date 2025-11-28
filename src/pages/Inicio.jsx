import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Inicio() {
	const [hotels, setHotels] = useState([]);
	const [cities, setCities] = useState([]);
	const [selectedCityId, setSelectedCityId] = useState('');
	const [searchOpen, setSearchOpen] = useState(false);

	const loadHotels = async () => {
		try {
			const res = await axios.get('http://localhost:3000/hotels');
			setHotels(res.data);
		} catch (error) {
			console.error('Error cargando hoteles:', error);
		}
	};

	const loadCities = async () => {
		try {
			const res = await axios.get('http://localhost:3000/cities');
			setCities(res.data);
		} catch (error) {
			console.error('Error cargando ciudades:', error);
		}
	};

	useEffect(() => {
		loadHotels();
		loadCities();
	}, []);

	const filtered = hotels.filter((h) => {
		if (!selectedCityId) return true;
		return h.city_id === Number(selectedCityId);
	});

	const handleSelectCity = (cityId) => {
		setSelectedCityId(cityId);
		setSearchOpen(false);
	};

	return (
		<div className="page container">
			<header className="home-header">
				<h1>Hoteles</h1>
				<div className="search-wrapper">
					<button
						className="search-btn"
						onClick={() => setSearchOpen(!searchOpen)}
					>
						{selectedCityId
							? cities.find((c) => c.id === Number(selectedCityId))?.name ||
							  'Seleccionar ciudad'
							: '🔍 Filtrar por ciudad'}
					</button>
					{searchOpen && (
						<div className="city-dropdown">
							<button
								className="city-option"
								onClick={() => {
									setSelectedCityId('');
									setSearchOpen(false);
								}}
							>
								Todas las ciudades
							</button>
							{cities.map((city) => (
								<button
									key={city.id}
									className="city-option"
									onClick={() => handleSelectCity(city.id)}
								>
									{city.name} ({city.country || 'País'})
								</button>
							))}
						</div>
					)}
				</div>
			</header>

			<section className="hotels-grid">
				{filtered.map((hotel) => (
					<article className="hotel-card" key={hotel.id}>
						<div className="hotel-image-wrap">
							<img
								className="hotel-image"
								src={
									hotel.ImageUrl ||
									hotel.imageUrl ||
									hotel.image ||
									hotel.url ||
									'https://via.placeholder.com/300x180?text=No+Image'
								}
								alt={hotel.name}
							/>
						</div>
						<div className="hotel-body">
							<h3>{hotel.name}</h3>
							<p>{hotel.stars ? `${hotel.stars} ⭐` : null}</p>
							<p className="price">
								{hotel.price
									? new Intl.NumberFormat('es-CO', {
											style: 'currency',
											currency: 'COP',
									  }).format(hotel.price)
									: '—'}
							</p>
							<Link to={`/hotels/${hotel.id}`} className="btn">
								Ver hotel
							</Link>
						</div>
					</article>
				))}
			</section>
		</div>
	);
}

export default Inicio;
