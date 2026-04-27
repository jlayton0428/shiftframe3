// @ts-ignore
import "./globals.css"; 
import { VanguardProvider } from "../context/VanguardContext";

export const metadata = {
  title: "ShiftFrame",
  description: "Creative Workspace",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true} className="antialiased">
        <VanguardProvider>
          {children}
        </VanguardProvider>
      </body>
    </html>
  );
}