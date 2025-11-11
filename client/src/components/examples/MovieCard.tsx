import MovieCard from "../MovieCard";
import posterImage from "@assets/generated_images/Action_movie_poster_cyberpunk_faa055fd.png";

export default function MovieCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="w-64">
        <MovieCard
          id="1"
          title="Cyberpunk 2077: The Movie"
          thumbnail={posterImage}
          genre="Ação"
          year={2024}
          onClick={() => console.log("Movie clicked")}
        />
      </div>
    </div>
  );
}
