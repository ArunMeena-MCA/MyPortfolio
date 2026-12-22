import { Section, SectionHeading } from "./Education.jsx";
import LeetcodeProfile from "./LeetcodeProfile.jsx";
import GfgProfile from "./GfgProfile.jsx";

export default function CodingProfile() {
  return (
    <Section id="coding">
      <SectionHeading title="Coding Profile" />
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <LeetcodeProfile />
        <GfgProfile />
      </div>
    </Section>
  );
}
