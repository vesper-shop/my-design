import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";
import { defineDemos } from "../doc";
import doc from "./breadcrumb.doc";

export default defineDemos(doc, {
  Basic(props) {
    return (
      <Breadcrumb aria-label={props.text.label}>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#main">{props.text.home}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#main">{props.text.folder}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{props.text.page}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  },
});
