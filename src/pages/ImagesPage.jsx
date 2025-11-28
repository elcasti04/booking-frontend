import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ImagesPage() {
	const [images, setImages] = useState([]);
	const [file, setFile] = useState(null);

	useEffect(() => {
		loadImages();
	}, []);

	async function loadImages() {
		const res = await axios.get('http://localhost:3000/images');
		setImages(res.data);
	}

	const uploadImage = async (e) => {
		e.preventDefault();
		const formData = new FormData();
		formData.append('image', file);

		await axios.post('http://localhost:3000/images', formData);
		loadImages();
	};

	const deleteImage = async (id) => {
		await axios.delete(`http://localhost:3000/images/${id}`);
		loadImages();
	};

	return (
		<div>
			<h1>Images</h1>

			<form onSubmit={uploadImage}>
				<input type="file" onChange={(e) => setFile(e.target.files[0])} />
				<button>Upload</button>
			</form>

			<ul>
				{images.map((img) => (
					<li key={img.id}>
						<img src={img.url} width={150} />
						<button onClick={() => deleteImage(img.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
