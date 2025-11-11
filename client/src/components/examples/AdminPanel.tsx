import AdminPanel from "../AdminPanel";
import Navbar from "../Navbar";

export default function AdminPanelExample() {
  return (
    <div className="bg-background">
      <Navbar isAuthenticated={true} isSubscribed={true} />
      <AdminPanel
        onAddMovie={(movie) => console.log("Add movie:", movie)}
        onEditMovie={(id, movie) => console.log("Edit movie:", id, movie)}
        onDeleteMovie={(id) => console.log("Delete movie:", id)}
      />
    </div>
  );
}
