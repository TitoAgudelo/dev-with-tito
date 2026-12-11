import type { Metadata } from "next";
import "../../admin.css";

export const metadata: Metadata = {
  title: "Panel | Tito Agudelo",
  robots: { index: false, follow: false },
};


export default function AdminRoot({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="admin">{children}</div>;
}
