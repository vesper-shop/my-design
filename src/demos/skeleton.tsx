import { Skeleton } from "../components/ui/skeleton";
import { useDemo } from "../lib/i18n";

function ListItem() {
  const c = useDemo("skeleton");
  return (
    <div className="stack" role="status" aria-label={c.loading}>
      <Skeleton style={{ width: "40%" }} />
      <Skeleton />
      <Skeleton style={{ width: "75%" }} />
    </div>
  );
}

export default [ListItem];
