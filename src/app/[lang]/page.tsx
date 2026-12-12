import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { isLocale } from "@/i18n/locales";
import { Footer, Header, PANELS, SECTIONS } from "@/sections";
import { Panel, PanelGuard } from "@/ui/Panel";
import { Ruler } from "@/ui/Ruler";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  return (
    <>
      <Ruler />
      <Header content={content} locale={lang} />
      <main>
        {SECTIONS.map((Section, index) => (
          <Section key={index} content={content} locale={lang} />
        ))}
      </main>
      <Footer content={content} locale={lang} />
      <PanelGuard />
      {PANELS.map(({ id, label, Sections }) => (
        <Panel key={id} section={id} label={content.nav[label]} close={content.nav.close}>
          {Sections.map((Section, index) => (
            <Section key={index} content={content} locale={lang} />
          ))}
        </Panel>
      ))}
    </>
  );
}
