import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "My Portfolio",
  description: "Next.js 15 Modern Portfolio",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="fixed top-0 w-full bg-white shadow-md z-50">
          <div className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold text-indigo-600">🌸 Noshaba</h1>
            <nav className="space-x-6">
              <a href="/" className="hover:text-indigo-500">Home</a>
              <a href="/projects" className="hover:text-indigo-500">Projects</a>
              <a href="/about" className="hover:text-indigo-500">About</a>
              <a href="/contact" className="hover:text-indigo-500">Contact</a>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="container mx-auto pt-24 p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 text-center p-4 mt-10">
          © {new Date().getFullYear()} Noshaba | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
