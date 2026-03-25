import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container max-w-7xl flex h-16 items-center justify-between px-4 md:px-6">
          <Link
            to="/"
            className="text-lg font-semibold tracking-tight uppercase hover:opacity-80 transition-opacity"
          >
            <span className="text-muted-foreground font-normal">
              <font color="#121212">THE HAIR SHOP</font>
            </span>
          </Link>
          <nav>
            <Link
              to="/catalog"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Catálogo
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      <footer className="border-t border-border/40 py-8 mt-auto">
        <div className="container max-w-7xl px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Curling. Todos os direitos reservados.
          </p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Pinterest
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Termos
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
