import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Predictions", href: "/predictions" },
    { name: "Forecasting", href: "/forecasting" }, // <-- NEW LINK ADDED
    { name: "Simulator", href: "/simulator" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex items-center justify-between px-6 py-3 rounded-full backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl">
        {/* Logo - Left Side */}
        <div className="flex items-center">
          <Zap className="h-5 w-5 text-white mr-2" aria-label="PowerGrid logo" />
          
        </div>

        {/* Navigation Links - Center */}
        <div className="flex space-x-1 mx-8 space">
          {navigation.map(({ name, href }) => (
            <Link
              key={name}
              to={href}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                isActive(href)
                  ? "bg-white/20 text-white backdrop-blur-sm"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              )}
              aria-current={isActive(href) ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </div>

        {/* Action Buttons - Right Side */}
        <div className="flex space-x-3">
          <Link to="/login">
            <Button 
              variant="ghost" 
              className="space text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm h-auto rounded-full font-medium transition-all duration-200"
            >
              Login
            </Button>
          </Link>
          <Link to="/register">
            <Button className="space bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 px-4 py-2 rounded-full font-medium text-sm h-auto border border-white/30 transition-all duration-200">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
