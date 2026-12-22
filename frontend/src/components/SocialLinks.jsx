import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaGlobe } from "react-icons/fa";
import LeetCodeLogo from "./LeetCodeLogo.jsx";
import { social_accounts } from "../config/data.js";

// Each icon in its brand's official colours (LeetCode uses its real
// three-colour mark). GitHub's mark is black on light
// backgrounds and white on dark ones, so it follows the theme's ink colour.
const ICONS = {
  FaGithub: { Icon: FaGithub, color: "rgb(var(--c-ink))", glow: "var(--c-ink)" },
  FaLinkedin: { Icon: FaLinkedin, color: "#0A66C2", glow: "10 102 194" },
  SiLeetcode: { Icon: LeetCodeLogo, color: "#FFA116", glow: "255 161 22" },
  FaInstagram: { Icon: FaInstagram, color: "#E4405F", glow: "228 64 95" },
  FaTwitter: { Icon: FaTwitter, color: "#1DA1F2", glow: "29 161 242" },
  FaGlobe: { Icon: FaGlobe, color: "rgb(var(--c-cyan))", glow: "var(--c-cyan)" },
};

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {social_accounts.map((acc) => {
        const { Icon, color, glow } = ICONS[acc.icon] || ICONS.FaGlobe;
        return (
          <a
            key={acc.id}
            href={acc.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={acc.label}
            title={acc.label}
            style={{ color, "--brand": glow }}
            className="social-chip grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ease-out hover:-translate-y-0.5"
          >
            {acc.icon === "FaLinkedin" ? (
              // The real logo has a white "in" on blue; the icon's letters are
              // cut-outs, so back them with white to match on dark themes too.
              <span className="relative grid place-items-center">
                <span className="absolute inset-[3px] rounded-[2px] bg-white" />
                <Icon size={18} className="relative" />
              </span>
            ) : (
              <Icon size={18} />
            )}
          </a>
        );
      })}
    </div>
  );
}
