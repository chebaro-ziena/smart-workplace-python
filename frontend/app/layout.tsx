import "./globals.css";

export const metadata = {
  title: "Smart Workplace",
  description: "Smart Workplace Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
