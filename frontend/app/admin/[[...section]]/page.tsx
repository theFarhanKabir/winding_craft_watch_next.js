import { AdminPanel } from "@/components/AdminPanel";

export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const { section } = await params;
  return <AdminPanel section={section?.[0] ?? "overview"} />;
}
