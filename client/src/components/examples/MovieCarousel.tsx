import MovieCarousel from "../MovieCarousel";
import poster1 from "@assets/generated_images/Action_movie_poster_cyberpunk_faa055fd.png";
import poster2 from "@assets/generated_images/Romance_movie_poster_sunset_11e3e63b.png";
import poster3 from "@assets/generated_images/Sci-fi_space_movie_poster_27e9df00.png";
import poster4 from "@assets/generated_images/Horror_mansion_movie_poster_e0fe035f.png";
import poster5 from "@assets/generated_images/Comedy_urban_movie_poster_7da2ca50.png";
import poster6 from "@assets/generated_images/Fantasy_dragon_movie_poster_81f561f4.png";

export default function MovieCarouselExample() {
  const movies = [
    { id: "1", title: "Cyberpunk 2077", thumbnail: poster1, genre: "Ação", year: 2024 },
    { id: "2", title: "Amor ao Pôr do Sol", thumbnail: poster2, genre: "Romance", year: 2023 },
    { id: "3", title: "Além das Estrelas", thumbnail: poster3, genre: "Ficção Científica", year: 2024 },
    { id: "4", title: "A Mansão Assombrada", thumbnail: poster4, genre: "Terror", year: 2023 },
    { id: "5", title: "Comédia Urbana", thumbnail: poster5, genre: "Comédia", year: 2024 },
    { id: "6", title: "O Último Dragão", thumbnail: poster6, genre: "Fantasia", year: 2024 },
  ];

  return (
    <div className="bg-background py-8">
      <MovieCarousel title="Em Alta" movies={movies} onMovieClick={(id) => console.log("Movie clicked:", id)} />
    </div>
  );
}
