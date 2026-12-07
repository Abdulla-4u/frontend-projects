import { Link } from "react-router-dom";
import { Clapperboard } from "lucide-react";


export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="page-container flex flex-col items-center py-12 sm:py-14">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2"
          aria-label="CineScope home"
        >
          <Clapperboard className="size-6 text-brand" />

          <span className="font-display text-3xl tracking-wide text-white">
            CINE<span className="text-brand">SCOPE</span>
          </span>
        </Link>

        {/* Copyright */}
        <p className="mt-5 text-center text-xs text-white/30">
          © {new Date().getFullYear()} CineScope. All rights reserved.
        </p>

        <p className="mt-2 text-center text-[11px] text-white/25">
          Movie information provided by OMDb API.
        </p>
      </div>
    </footer>
  );
}
