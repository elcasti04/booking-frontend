import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ReviewsPage() {
	const [reviews, setReviews] = useState([]);
	const [form, setForm] = useState({
		userId: '',
		hotelId: '',
		rating: '',
		comment: '',
	});

	useEffect(() => {
		loadReviews();
	}, []);

	async function loadReviews() {
		const res = await axios.get('http://localhost:3000/reviews');
		setReviews(res.data);
	}

	const createReview = async (e) => {
		e.preventDefault();
		await axios.post('http://localhost:3000/reviews', form);
		loadReviews();
	};

	const deleteReview = async (id) => {
		await axios.delete(`http://localhost:3000/reviews/${id}`);
		loadReviews();
	};

	return (
		<div>
			<h1>Reviews</h1>

			<form onSubmit={createReview}>
				<input
					placeholder="User ID"
					onChange={(e) => setForm({ ...form, userId: e.target.value })}
				/>
				<input
					placeholder="Hotel ID"
					onChange={(e) => setForm({ ...form, hotelId: e.target.value })}
				/>
				<input
					placeholder="Rating"
					onChange={(e) => setForm({ ...form, rating: e.target.value })}
				/>
				<textarea
					placeholder="Comment"
					onChange={(e) => setForm({ ...form, comment: e.target.value })}
				/>
				<button>Create</button>
			</form>

			<ul>
				{reviews.map((r) => (
					<li key={r.id}>
						Review {r.id} - Rating {r.rating}
						<button onClick={() => deleteReview(r.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
