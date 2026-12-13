import "./globals.css";

export const metadata = {
  title: "Mihir Kantwala — FullStack Developer",
  description:
    "Full Stack Developer building thoughtful digital experiences — from pixel-perfect UIs to resilient backend systems.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Node.js",
    "TypeScript",
    "Next.js",
  ],
  authors: [{ name: "Mihir Kantwala" }],
  openGraph: {
    title: "Mihir Kantwala — Full Stack Developer",
    description: "Building thoughtful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
         * Inline script to apply dark mode class BEFORE paint,
         * preventing flash of wrong theme on load.
         */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (stored === 'dark' || (!stored && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
