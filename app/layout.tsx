import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Boot & Shoe Blog",
  description:
    "A blog about the nuts and bolts of programmings along with the philosophy.",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#1a2642" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <div className="min-h-screen max-w-prose mx-auto my-6 md:my-10 px-7 md:px-10">
          {children}
        </div>
      </body>
    </html>
  );
}
