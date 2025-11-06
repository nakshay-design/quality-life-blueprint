import { Link } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-xl font-bold hover:opacity-80 transition-opacity">
                Logo
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link to="/" className="hover:opacity-80 transition-opacity">Home</Link>
                <Link to="/about" className="hover:opacity-80 transition-opacity">About</Link>
                <Link to="/achievements" className="hover:opacity-80 transition-opacity">Achievements</Link>
                <Link to="/books" className="hover:opacity-80 transition-opacity">Books</Link>
                <Link to="/events" className="hover:opacity-80 transition-opacity">Events</Link>
                <Link to="/blog" className="hover:opacity-80 transition-opacity">Blog</Link>
                <Link to="/contact" className="hover:opacity-80 transition-opacity">Contact</Link>
                <Link to="/testimonials" className="hover:opacity-80 transition-opacity">Testimonials</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
