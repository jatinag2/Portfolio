import { useState } from "react";
import { Button } from "@/components/Button.jsx";
import { Menu, X } from "lucide-react";
const navlink = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [ismobilemenuopen, setismobilemenuopen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 bg-transparent py-5 z-20">
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary "
        >
          Stack_42<span className="text-primary">.</span>
        </a>
        {/* desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-2 flex items-center gap-1">
            {navlink.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* call to action button */}
        <div className="hidden md:block ">
          <Button
            size="sm"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Contact Me
          </Button>
        </div>

        {/* mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setismobilemenuopen((prev) => !prev)}
        >
          {ismobilemenuopen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {ismobilemenuopen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto py-4 px-6 flex flex-col gap-4">
            {navlink.map((link, index) => (
              <a href={link.href} key={index} className="">
                {link.label}
              </a>
            ))}
            <Button
              size="sm"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
