import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "SkillForge AI – Personalized Learning & Interview Prep Platform",
  description: "Accelerate your career with AI-generated roadmaps, interactive topic quizzes, and realistic mock interview feedback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-purple-500/30 selection:text-purple-200">
        <div className="relative min-h-screen bg-[#030014] text-white overflow-hidden">
          {/* Ambient Glows */}
          <div className="glow-spot-purple top-[10%] left-[-5%]" />
          <div className="glow-spot-blue top-[40%] right-[-10%]" />
          <div className="glow-spot-purple top-[75%] left-[20%]" />
          
          <Navbar />
          
          <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
