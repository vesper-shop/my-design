import { Maximize2 } from "lucide-react";
import { useContent } from "../lib/i18n";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

type Sample = ReturnType<typeof useContent>["samples"][number];

function SpecimenBody({ sample, paragraphs }: { sample: Sample; paragraphs: string[] }) {
  return (
    <div className={`specimen-prose specimen-prose--${sample.kind}`}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {sample.items.length > 0 && (
        <ul className="plain-list">
          {sample.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Specimens() {
  const content = useContent();
  return (
    <div className="card-grid specimen-grid">
      {content.samples.map((sample) => (
        <Dialog key={sample.id}>
          <DialogTrigger
            className="panel specimen-trigger"
            aria-label={`${content.labels.preview}: ${sample.heading}`}
          >
            <span className="card-title">{sample.heading}</span>
            <SpecimenBody sample={sample} paragraphs={sample.paragraphs.slice(0, 1)} />
            <span className="split-row meta">
              {sample.title} · {sample.meta}
              <Maximize2 aria-hidden="true" />
            </span>
          </DialogTrigger>
          <DialogContent size="reading" closeLabel={content.labels.close}>
            <DialogHeader>
              <DialogTitle>{sample.heading}</DialogTitle>
              <p className="meta">
                {sample.title} · {sample.meta}
              </p>
            </DialogHeader>
            <SpecimenBody sample={sample} paragraphs={sample.paragraphs} />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
