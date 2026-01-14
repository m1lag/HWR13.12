import React, { useState, useEffect } from "react";

export default function LandmarkPhotos() {
    const [photos, setPhotos] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(
            "https://pixabay.com/api/?key=54167411-228954fcdbe842121e8e72273&q=tokyo&image_type=photo"
        )
            .then((res) => res.json())
            .then((data) => {
                if (data.hits) {
                    setPhotos(data.hits.slice(0, 3));
                } else {
                    setError("Фото не знайдено");
                }
            })
            .catch((err) => {
                console.error(err);
                setError("Помилка завантаження фото");
            });
    }, []);

    return (
        <div>
            <h3>Фото пам'яток:</h3>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {photos.length === 0 && !error && <p>Завантаження...</p>}
            {photos.map((p) => (
                <img
                    key={p.id}
                    src={p.webformatURL}
                    alt={p.tags}
                    style={{ width: "200px", margin: "10px" }}
                />
            ))}
        </div>
    );
}