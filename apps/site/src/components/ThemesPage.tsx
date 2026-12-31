import { AlignCenter, AlignLeft, AlignRight } from "@lucide/solid";
import { Badge } from "@my-design/ui/badge";
import { Button } from "@my-design/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@my-design/ui/card";
import { Field, FieldLabel } from "@my-design/ui/field";
import { Input } from "@my-design/ui/input";
import { NumberInput } from "@my-design/ui/number-input";
import { Progress } from "@my-design/ui/progress";
import { SegmentedControl, SegmentedControlItem } from "@my-design/ui/segmented-control";
import { Slider } from "@my-design/ui/slider";
import { Switch } from "@my-design/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@my-design/ui/tabs";
import { Toggle, ToggleGroup, ToggleIcon } from "@my-design/ui/toggle";
import { content } from "../lib/i18n";
import { changeLook, look, looks } from "../lib/theme";
import { Section } from "./Section";
import "../styles/themes.css";

const t = () => content().themes;

function Post() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t().post}</CardTitle>
        <CardDescription>{t().postNote}</CardDescription>
        <CardAction>
          <Badge variant="default">{t().draft}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent class="stack">
        <Field>
          <FieldLabel>{t().title}</FieldLabel>
          <Input defaultValue={t().titleValue} />
        </Field>
        <Slider label={t().size} defaultValue={18} min={12} max={24} />
        <ToggleGroup aria-label={t().align} defaultValue={["left"]} deselectable={false}>
          <Toggle value="left" aria-label={t().left}>
            <ToggleIcon>
              <AlignLeft />
            </ToggleIcon>
          </Toggle>
          <Toggle value="center" aria-label={t().center}>
            <ToggleIcon>
              <AlignCenter />
            </ToggleIcon>
          </Toggle>
          <Toggle value="right" aria-label={t().right}>
            <ToggleIcon>
              <AlignRight />
            </ToggleIcon>
          </Toggle>
        </ToggleGroup>
      </CardContent>
      <CardFooter>
        <Button>{t().publish}</Button>
        <Button variant="outline">{t().save}</Button>
        <Button variant="ghost">{t().discard}</Button>
      </CardFooter>
    </Card>
  );
}

function Settings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t().settings}</CardTitle>
        <CardDescription>{t().settingsNote}</CardDescription>
      </CardHeader>
      <CardContent class="stack">
        <Field orientation="horizontal">
          <FieldLabel>{t().replies}</FieldLabel>
          <Switch defaultChecked />
        </Field>
        <Field orientation="horizontal">
          <FieldLabel>{t().digest}</FieldLabel>
          <Switch />
        </Field>
        <SegmentedControl aria-label={t().audience} defaultValue="all">
          <SegmentedControlItem value="all">{t().everyone}</SegmentedControlItem>
          <SegmentedControlItem value="friends">{t().friends}</SegmentedControlItem>
        </SegmentedControl>
        <Field>
          <FieldLabel>{t().pictures}</FieldLabel>
          <NumberInput
            defaultValue={3}
            min={1}
            max={9}
            decreaseLabel={t().decrease}
            increaseLabel={t().increase}
          />
        </Field>
        <Progress label={t().upload} value={70} />
      </CardContent>
    </Card>
  );
}

export default function ThemesPage() {
  return (
    <>
      <header>
        <h1 class="library-title">{content().pages.themes.title}</h1>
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
                <Post />
                <Settings />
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
