import { Tabs, TabsContent, TabsList, TabsTrigger } from "@my-design/ui/tabs";
import { Toggle } from "@my-design/ui/toggle";
import { content } from "../lib/i18n";
import { changeLook, look, looks } from "../lib/theme";
import { PostCard, SettingsCard } from "./ExampleCards";
import { Section } from "./Section";
import "../styles/themes.css";

const t = () => content().themes;

export default function ThemesPage() {
  return (
    <>
      <header>
        <h1>{content().pages.themes.title}</h1>
        <p class="page-description measure muted">{content().pages.themes.subtitle}</p>
      </header>
      {looks.map((id) => (
        <Section id={id}>
          <Toggle
            pressed={look() === id}
            onPressedChange={(pressed) => changeLook(pressed ? id : null)}
          >
            {t().apply}
          </Toggle>
          <div class="theme-stage" data-theme={id}>
            <Tabs defaultValue="new">
              <TabsList aria-label={t().tabs}>
                <TabsTrigger value="new">{t().newest}</TabsTrigger>
                <TabsTrigger value="saved">{t().saved}</TabsTrigger>
              </TabsList>
              <TabsContent value="new" class="card-grid">
                <PostCard />
                <SettingsCard />
              </TabsContent>
              <TabsContent value="saved">
                <p class="muted">{t().empty}</p>
              </TabsContent>
            </Tabs>
          </div>
        </Section>
      ))}
    </>
  );
}
