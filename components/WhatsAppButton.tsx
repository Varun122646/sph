import { MessageCircle } from "lucide-react";

const WA_NUMBER = "919833605550";
const WA_TEXT =
  "Hello Sunday Pure — I'd like to plan a curated journey.";

export function WhatsAppButton() {
  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sunday Pure on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:bg-[#1ebe5b] md:bottom-8 md:right-8"
    >
      <MessageCircle size={26} className="fill-current" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[11px] font-medium uppercase tracking-widest2 text-bone-50 opacity-0 transition group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
