import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-16">
      <p className="text-4xl font-bold">Capy Guide</p>
      <p className="text-2xl font-bold">
        <Link href="/adventurers">Adventurers</Link>
      </p>
    </div>
  );
}
