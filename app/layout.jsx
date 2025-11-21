import "./globals.css";

export const metadata = { 
  title: "TempleConnect",
  description: "Reserve Your Divine Darshan Seamlessly"
};

export default function RootLayout({ children }) {
  return (
    <html className="font-sans">
      <body>{children}</body>
    </html>
  );
}
