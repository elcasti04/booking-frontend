import HotelDetail from './pages/HotelDetail.jsx';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cities from './pages/Cities.jsx';
import Inicio from './pages/Inicio.jsx';
import RegisterPage from './pages/RegisterPage.jsx';

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Inicio />} />
				<Route path="/cities" element={<Cities />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/hotels/:id" element={<HotelDetail />} />
			</Routes>
		</BrowserRouter>
	);
}
