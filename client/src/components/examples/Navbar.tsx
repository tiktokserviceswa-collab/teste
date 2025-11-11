import Navbar from "../Navbar";

export default function NavbarExample() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} isSubscribed={true} onSearchChange={(q) => console.log("Search:", q)} />
      <div className="pt-16 p-8">
        <p className="text-muted-foreground">Scroll to see navbar behavior</p>
      </div>
    </div>
  );
}
