import { useState } from "react";
import MovieDetailModal from "../MovieDetailModal";
import { Button } from "@/components/ui/button";
import posterImage from "@assets/generated_images/Sci-fi_space_movie_poster_27e9df00.png";

export default function MovieDetailModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  const movie = {
    id: "1",
    title: "Além das Estrelas",
    description:
      "Em um futuro distante, um astronauta solitário embarca em uma missão épica para salvar a humanidade. Atravessando galáxias inexploradas, ele descobre segredos que desafiam tudo o que conhecemos sobre o universo.",
    thumbnail: posterImage,
    genre: "Ficção Científica",
    year: 2024,
    duration: "2h 28min",
    rating: "12+",
  };

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setIsOpen(true)}>Abrir Modal</Button>
      <MovieDetailModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        movie={movie}
        onPlayClick={() => console.log("Play clicked")}
        onAddToListClick={() => console.log("Add to list clicked")}
      />
    </div>
  );
}
