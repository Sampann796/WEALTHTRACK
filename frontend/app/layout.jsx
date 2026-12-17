import "./globals.css";

export const metadata = {
  title: "WealthTrack — Your wealth, in view",
  description: "A thoughtful home for your investments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
