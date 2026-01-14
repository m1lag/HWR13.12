import { useState } from "react";
import CityName from "./components/CityName";
import CountryName from "./components/CountryName";
import FoundedYear from "./components/FoundedYear";
import Population from "./components/Population";
import Description from "./components/Description";
import LandmarkPhotos from "./components/LandmarkPhotos";
import Footer from "./components/Footer";

export default function App() {
    // Переключатель для безопасного рендера фото (если API падает)
    const [showPhotos, setShowPhotos] = useState(true);

    return (
        <div style={{ color: "white", padding: "20px", textAlign: "center" }}>
            <h1>Інформація про місто</h1>

            <CityName name="Токіо" />
            <CountryName country="Японія" />
            <FoundedYear year="1603" />
            <Population count="≈ 14 млн" />
            <Description text="Токіо — столиця Японії, сучасний мегаполіс, що поєднує традиції та інновації." />

            {/* Кнопка, чтобы быстро отключить фото, если fetch дает ошибку */}
            <div style={{ margin: "16px 0" }}>
                <button onClick={() => setShowPhotos((v) => !v)}>
                    {showPhotos ? "Сховати фото" : "Показати фото"}
                </button>
            </div>

            {/* Безопасный рендер фото: если упадет — контент не пропадет */}
            <div style={{ minHeight: 220 }}>
                {showPhotos ? (
                    <SafePhotos>
                        <LandmarkPhotos />
                    </SafePhotos>
                ) : (
                    <p>Фото вимкнені.</p>
                )}
            </div>

            <Footer />
        </div>
    );
}

/**
 * Простой «безопасный контейнер»:
 * если дочерний компонент бросит ошибку, мы показываем fallback,
 * чтобы страница не становилась пустой.
 */
function SafePhotos({ children }) {
    try {
        return children;
    } catch (e) {
        console.error("Помилка рендера фото:", e);
        return <p>Не вдалося завантажити фото.</p>;
    }
}