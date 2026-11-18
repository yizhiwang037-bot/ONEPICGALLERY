import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "卢伟｜创始人及艺术家档案｜ONEPIC GALLERY",
  description: "ONEPIC GALLERY 创始人、摄影艺术家卢伟的个人简介、展览经历与展览影像档案。",
};

export default function InfoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
