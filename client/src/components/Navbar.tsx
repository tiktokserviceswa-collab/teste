import { Search, Bell, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";

interface NavbarProps {
  isAuthenticated?: boolean;
  isSubscribed?: boolean;
  onSearchChange?: (query: string) => void;
}

export default function Navbar({ isAuthenticated = false, isSubscribed = false, onSearchChange }: NavbarProps) {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearchChange?.(value);
  };

  const navLinks = [
    { path: "/", label: "Início" },
    { path: "/filmes", label: "Filmes" },
    { path: "/series", label: "Séries" },
    { path: "/minha-lista", label: "Minha Lista" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          <div className="flex items-center gap-8">
            <Link href="/" data-testid="link-home">
              <h1 className="text-2xl font-bold text-primary tracking-tight cursor-pointer hover-elevate active-elevate-2 px-2 py-1 rounded-md">
                CINESTREAM
              </h1>
            </Link>
            
            {isAuthenticated && isSubscribed && (
              <div className="hidden md:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link key={link.path} href={link.path} data-testid={`link-${link.label.toLowerCase().replace(" ", "-")}`}>
                    <span
                      className={`text-sm cursor-pointer transition-colors ${
                        location === link.path
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated && isSubscribed && (
              <>
                {showSearch ? (
                  <Input
                    type="search"
                    placeholder="Buscar filmes e séries..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-64 bg-black/60 border-muted"
                    data-testid="input-search"
                    autoFocus
                    onBlur={() => !searchQuery && setShowSearch(false)}
                  />
                ) : (
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setShowSearch(true)}
                    data-testid="button-search"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                )}

                <Button size="icon" variant="ghost" data-testid="button-notifications">
                  <Bell className="h-5 w-5" />
                </Button>

                <Link href="/conta" data-testid="link-account">
                  <Avatar className="h-8 w-8 cursor-pointer hover-elevate active-elevate-2">
                    <AvatarImage src="" alt="User" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Link>
              </>
            )}

            {!isAuthenticated && (
              <Link href="/login" data-testid="link-login">
                <Button variant="default" size="sm">
                  Entrar
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
