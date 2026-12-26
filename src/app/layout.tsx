import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, JetBrains_Mono, Nunito } from "next/font/google";
import { BatchAccessGate } from "@/components/auth/BatchAccessGate";
import "./globals.css";

const balooDa2 = Baloo_Da_2({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo-da-2",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Juniors — Robotics For Juniors (Interactive 3D Orientation)",
  description:
    "17-slide interactive 3D orientation presentation for Creative Juniors: Robotics For Juniors. Explore Sense-Think-Act demos, quizzes, hardware kits, safety, projects, and Build-a-Bot mission.",
  applicationName: "Creative Juniors Robotics Orientation",
};

export const viewport: Viewport = {
  themeColor: "#fbfbff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${balooDa2.variable} ${nunito.variable} ${jetBrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#6654ec]/20 selection:text-[#252448]">
        <BatchAccessGate>{children}</BatchAccessGate>
      </body>
    </html>
  );
}
