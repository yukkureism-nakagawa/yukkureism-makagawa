import "./globals.css";

export const metadata = {
  title: "ゆっくりずむ中川",
  description: "北海道・中川町の自然と地域をゆっくり味わう体験サイト",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}