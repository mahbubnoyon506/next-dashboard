import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import AuthProvider from "./components/AuthProvider";

export const metadata: Metadata = {
  title: "Frontend Dashboard",
  description: "Frontend Developer Test - Mini Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#282828] text-white flex">
        <AuthProvider>
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Navbar />
            <main className="flex-1 p-3 md:p-6">{children}</main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
