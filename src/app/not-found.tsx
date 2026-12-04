import Link from "next/link";
import Background from "@/components/background/Background";
import ShinyBorder from "@/components/shared/ShinyBorder";
import AlienIcon from "@/components/shared/icons/alien";
import "./not-found.css";

export default function NotFound() {
  return (
    <div className="h-screen overflow-hidden relative z-10 select-none flex flex-col items-center justify-center gap-3 text-center p-6">
      <Background />
      <span className="lost-alien">
        <AlienIcon />
      </span>
      <p className="font-display text-gradient text-shadow text-7xl">404</p>
      <p className="font-doto font-semibold text-xl tracking-wide text-gradient">
        LOST IN SPACE
      </p>
      <p className="font-hand text-xl text-primary-light">
        my hooman never built this page. i checked. twice.
      </p>
      <Link
        href="/"
        className="mt-3 bg-primary-dark/10 outline outline-primary-light/0 relative rounded-md h-[32px] flex items-center justify-center cursor-pointer hover:shadow-[var(--shadow-inset)] transition-all duration-300"
      >
        <span className="text-sm pl-8 pr-8 pt-0 pb-0 font-wotfard text-primary-dark">
          Beam me home
        </span>
        <ShinyBorder />
      </Link>
    </div>
  );
}
