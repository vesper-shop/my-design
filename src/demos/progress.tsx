import { useState } from "react";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { useDemo } from "../lib/i18n";

function WithValue() {
  const c = useDemo("progress");
  const [value, setValue] = useState(40);
  return (
    <div className="stack">
      <Progress label={c.upload} value={value} />
      <div className="button-row">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setValue(value === 100 ? 0 : value + 20)}
        >
          {c.add}
        </Button>
      </div>
    </div>
  );
}

function UnknownLength() {
  const c = useDemo("progress");
  return <Progress label={c.index} value={null} />;
}

export default [WithValue, UnknownLength];
