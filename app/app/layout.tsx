import { ProductShell } from "@/components/app/ProductShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <ProductShell>{children}</ProductShell>;
}
