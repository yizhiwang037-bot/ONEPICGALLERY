import type { Metadata } from "next";
import ContactFooter from "./components/ContactFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONEPIC GALLERY｜摄影艺术与视觉创作",
  description: "ONEPIC GALLERY 是位于杭州的独立摄影艺术空间，呈现卢伟的摄影作品并开展品牌影像合作。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <ContactFooter />
      </body>
    </html>
  );
}
