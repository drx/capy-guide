"use client";

import { usePathname } from "next/navigation";

export default function Background({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  const pathname = usePathname();
  const segments = pathname.split("/");

  let bgClassName = "";
  if (segments[1] === "adventurers") {
    // bgClassName = "bg-linear-to-b from-[#943345] to-[#67192d]";
    bgClassName = "bg-linear-to-b from-[#be4b5b] to-[#91303b]";
  }
  return (
    <body
      className={`${className} ${bgClassName} transition-colors duration-300`}
    >
      {children}
    </body>
  );
}
