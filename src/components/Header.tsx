import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from "react-router-dom";

const navItems = [
  { label: "Inicio", path: "/" },
  { label: "Sign Up", path: "/signup" },
  { label: "Login", path: "/login" }
];



const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-foreground">
            LuminMind
          </div>
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
const logout = () => {
  localStorage.removeItem("userId");
  navigate("/login");
};

export default Header;
