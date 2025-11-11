import { Plus, Edit, Trash2, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  description: string;
}

interface AdminPanelProps {
  movies?: Movie[];
  onAddMovie?: (movie: Omit<Movie, "id">) => void;
  onEditMovie?: (id: string, movie: Omit<Movie, "id">) => void;
  onDeleteMovie?: (id: string) => void;
}

export default function AdminPanel({ movies = [], onAddMovie, onEditMovie, onDeleteMovie }: AdminPanelProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    year: new Date().getFullYear(),
    description: "",
  });

  const defaultMovies: Movie[] = movies.length > 0 ? movies : [
    { id: "1", title: "Cyberpunk 2077", genre: "Ação", year: 2024, description: "Filme de ação futurista" },
    { id: "2", title: "Amor ao Pôr do Sol", genre: "Romance", year: 2023, description: "Romance emocionante" },
    { id: "3", title: "Além das Estrelas", genre: "Ficção Científica", year: 2024, description: "Aventura espacial" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMovie) {
      onEditMovie?.(editingMovie.id, formData);
      console.log("Edit movie:", editingMovie.id, formData);
    } else {
      onAddMovie?.(formData);
      console.log("Add movie:", formData);
    }
    setIsDialogOpen(false);
    setEditingMovie(null);
    setFormData({ title: "", genre: "", year: new Date().getFullYear(), description: "" });
  };

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title,
      genre: movie.genre,
      year: movie.year,
      description: movie.description,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    onDeleteMovie?.(id);
    console.log("Delete movie:", id);
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <Film className="h-8 w-8 text-primary" />
              Painel Administrativo
            </h1>
            <p className="text-muted-foreground">Gerencie o catálogo de filmes e séries</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setEditingMovie(null);
                  setFormData({ title: "", genre: "", year: new Date().getFullYear(), description: "" });
                }}
                data-testid="button-add-movie"
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Filme
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingMovie ? "Editar Filme" : "Adicionar Novo Filme"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      data-testid="input-movie-title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Ano</Label>
                    <Input
                      id="year"
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                      required
                      data-testid="input-movie-year"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="genre">Gênero</Label>
                  <Select
                    value={formData.genre}
                    onValueChange={(value) => setFormData({ ...formData, genre: value })}
                  >
                    <SelectTrigger data-testid="select-movie-genre">
                      <SelectValue placeholder="Selecione o gênero" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ação">Ação</SelectItem>
                      <SelectItem value="Romance">Romance</SelectItem>
                      <SelectItem value="Ficção Científica">Ficção Científica</SelectItem>
                      <SelectItem value="Terror">Terror</SelectItem>
                      <SelectItem value="Comédia">Comédia</SelectItem>
                      <SelectItem value="Fantasia">Fantasia</SelectItem>
                      <SelectItem value="Drama">Drama</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    required
                    data-testid="input-movie-description"
                  />
                </div>

                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" data-testid="button-save-movie">
                    {editingMovie ? "Salvar" : "Adicionar"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Catálogo de Filmes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Gênero</TableHead>
                  <TableHead>Ano</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {defaultMovies.map((movie) => (
                  <TableRow key={movie.id} data-testid={`row-movie-${movie.id}`}>
                    <TableCell className="font-medium">{movie.title}</TableCell>
                    <TableCell>{movie.genre}</TableCell>
                    <TableCell>{movie.year}</TableCell>
                    <TableCell className="max-w-xs truncate">{movie.description}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleEdit(movie)}
                          data-testid={`button-edit-${movie.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDelete(movie.id)}
                          data-testid={`button-delete-${movie.id}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
