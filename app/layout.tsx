import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Metric Health Checker — Weekly Growth Scores",
  description: "Connect your analytics tools and get weekly health scores for key growth metrics. Built for pre-series A founders and growth leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="83eaef6e-b7bd-4ace-893f-be2e3e481bed"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
