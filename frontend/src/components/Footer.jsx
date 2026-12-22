import { personal_details } from "../config/data.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 pb-10">
      <div className="flex flex-col items-center gap-5 border-t border-border pt-8 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {personal_details.name}
          <span className="mx-2 text-border">/</span>
          {personal_details.location}
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
