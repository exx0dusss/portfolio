import { Link } from "@/components/link";

import { Section, SectionLabel, SectionNote } from "@/components/page";
import { type Dictionary, type Locale, localePath } from "@/i18n";

import { localizeTimeline, ROLES } from "../[lang]/experience/_components/timeline";
import { RoleList } from "./role-list";

/** Experience section: work roles as a compact role / company / years list. */
export function ExperienceSection({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["experience"];
}) {
  const rows = localizeTimeline(ROLES, dict.roles, dict.now);

  return (
    <Section id="experience">
      <SectionLabel>
        {dict.label}
        <SectionNote>
          {dict.subBefore} <Link href={localePath(lang, "/experience")}>{dict.subLink}</Link>
        </SectionNote>
      </SectionLabel>
      <RoleList rows={rows} />
    </Section>
  );
}
