// app/layout.tsx
import './globals.css';
import Link from 'next/link';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Recipe Manager',
  description: 'Personal Recipe Manager with Prisma + SQLite',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />

        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <Link className="navbar-brand" href="/">Recipe Manager</Link>
            <div>
              <Link className="btn btn-outline-light me-2" href="/">Home</Link>
              <Link className="btn btn-outline-light" href="/explore">Explore (TheMealDB)</Link>
            </div>
          </div>
        </nav>

        {children}

        <footer className="bg-light text-center py-3 mt-5">
          <div className="container">© {new Date().getFullYear()} Recipe Manager</div>
        </footer>
      </body>
    </html>
  );
}
