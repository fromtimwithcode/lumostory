import { Header } from "@/components/layout/header";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-1 min-h-0">{children}</main>
    </>
  );
}
