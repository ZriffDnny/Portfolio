import { useTranslation } from "react-i18next";
import { Container, Section, SectionHeading } from "../ui";
import Timeline from "./Timeline";

// Copy lives under education.<key>.* in the locale files. `tags` are the short
// mono labels rendered as a chip row under the bullets. `meta: false` skips the
// meta line for an entry that has none in either locale.
const items = [
  {
    key: "peoplelogy",
    bullets: ["b1", "b2"],
    tags: ["t1", "t2", "t3"],
    // No meta line for the bootcamp. i18next hands back the key itself for an
    // empty string, which put "education.peoplelogy.meta" on the page, so an
    // entry without one says so here instead of carrying an empty string.
    meta: false,
  },
  {
    key: "uitm",
    bullets: ["b1", "b2", "b3", "b4"],
    tags: ["t1", "t2", "t3", "t4", "t5"],
  },
  { key: "matrikulasi", bullets: ["b1", "b2"], tags: ["t1", "t2", "t3"] },
];

function Education() {
  const { t } = useTranslation();

  const entries = items.map(({ key, bullets = [], tags = [], meta = true }) => ({
    id: key,
    period: t(`education.${key}.period`),
    role: t(`education.${key}.role`),
    company: t(`education.${key}.company`),
    meta: meta ? t(`education.${key}.meta`) : "",
    bullets: bullets.map((b) => t(`education.${key}.${b}`)),
    tags: tags.map((tag) => t(`education.${key}.${tag}`)),
    tagsLabel: t("education.topicsLabel"),
  }));

  return (
    <Section hairline id="education">
      <Container>
        <SectionHeading
          title={t("about.educationTitle")}
        />
        <Timeline entries={entries} />
      </Container>
    </Section>
  );
}

export default Education;
