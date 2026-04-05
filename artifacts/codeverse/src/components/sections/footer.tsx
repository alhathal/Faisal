import { useLang } from "@/context/language";
import { MessageCircle, Mail } from "lucide-react";

export const Footer = () => {
  const { t, isAr } = useLang();

  return (
    <footer style={{ background: "#07041a", borderTop: "1px solid rgba(167,139,250,0.1)" }} className="py-12 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Logo + name */}
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="Faisal Alhathal" className="h-10 w-auto"
              style={{ filter: "drop-shadow(0 0 10px rgba(167,139,250,0.3))" }} />
            <div>
              <div className="font-light text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                {isAr ? "فيصل فواز الهذال" : "Faisal Alhathal"}
              </div>
              <div className="font-mono text-xs" style={{ color: "rgba(167,139,250,0.5)" }}>
                {t("Developer & Designer · Riyadh", "مطوّر ومصمم · الرياض")}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-6 text-sm font-light">
            <a href="https://wa.me/966598116198" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 transition-opacity hover:opacity-100"
              style={{ color: "rgba(255,255,255,0.45)" }}>
              <MessageCircle className="w-4 h-4" style={{ color: "#4ade80" }} />
              {t("WhatsApp", "واتساب")}
            </a>
            <a href="mailto:faisal@alhathals.com"
              className="flex items-center gap-2 transition-opacity hover:opacity-100"
              style={{ color: "rgba(255,255,255,0.45)" }}>
              <Mail className="w-4 h-4" />
              {t("Email", "البريد")}
            </a>
          </div>

          {/* Copyright */}
          <div className="font-mono text-xs" style={{ color: "rgba(167,139,250,0.35)" }}>
            &copy; {new Date().getFullYear()} Faisal Alhathal
          </div>
        </div>
      </div>
    </footer>
  );
};
