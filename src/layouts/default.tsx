import { Link } from "@heroui/link";

import { Navbar } from "@/components/navbar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col h-screen font-titillium">
      <Navbar />
      <div className="w-full mx-auto flex-grow">{children}</div>
      <footer className="w-full flex items-center justify-center py-3">
        <Link
          isExternal
          className="flex items-center gap-1 text-current"
          href="https://github.com/jhomudev"
          title="jhomudev github"
        >
          <span className="text-default-600">Develop by</span>
          <p className="text-primary">jhomudev</p>
        </Link>
      </footer>
    </div>
  );
}
