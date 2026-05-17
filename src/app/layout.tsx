import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "HS, The Second Season",
  description: "삶의 다음 계절을 천천히 기록합니다",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <AuthProvider>
          <NavBar />
          <main className="fade-in">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
