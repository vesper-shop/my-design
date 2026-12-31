import { Resizable, ResizableHandle, ResizablePanel } from "./resizable";
import { defineDemos } from "../doc";
import doc from "./resizable.doc";

export default defineDemos(doc, {
  Panes(props) {
    return (
      <div class="panel resizable-demo">
        <Resizable>
          <ResizablePanel defaultSize={35} minSize={20}>
            {props.text.list}
          </ResizablePanel>
          <ResizableHandle aria-label={props.text.handle} />
          <ResizablePanel minSize={20}>{props.text.note}</ResizablePanel>
        </Resizable>
      </div>
    );
  },
});
