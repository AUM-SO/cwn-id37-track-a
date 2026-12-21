export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        {children}
        <footer data-testid="build-stamp">
          {process.env.STUDENT_TAG} · {process.env.AI_MODE}
        </footer>
      </body>
    </html>
  );
}
