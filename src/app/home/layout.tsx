import BottomTabBar from "@/components/BottomTabBar";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <main className="flex-1 overflow-y-auto pb-[80px]">{children}</main>
      <BottomTabBar />
    </div>
  );
}
