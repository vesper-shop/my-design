type Prop = { name: string; type: string; default?: string };

/** Code and signatures are the same in every language. The text is in components.json, in the same order. */
export const library = [
  {
    id: "button",
    name: "Button",
    group: "actions",
    docs: "button",
    usage: `import { Button } from "@/components/ui/button";

<Button variant="outline" onClick={save}>
  <Download aria-hidden="true" />
  Download
</Button>`,
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
        default: '"default"',
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg" | "icon" | "icon-sm"',
        default: '"default"',
      },
      { name: "onClick", type: "(event) => unknown" },
      { name: "render", type: "ReactElement" },
    ],
  },
  {
    id: "icon-button",
    name: "Icon Button",
    group: "actions",
    usage: `import { IconButton } from "@/components/ui/icon-button";

<IconButton icon={Share2} label="Share" onClick={share} />`,
    props: [
      { name: "icon", type: "LucideIcon" },
      { name: "label", type: "string" },
      { name: "variant", type: 'ButtonProps["variant"]', default: '"ghost"' },
      { name: "size", type: '"icon" | "icon-sm"', default: '"icon"' },
    ],
  },
  {
    id: "dropdown-menu",
    name: "Dropdown Menu",
    group: "actions",
    docs: "menu",
    usage: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

<DropdownMenu onAction={run}>
  <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem value="rename">Rename</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem value="delete" destructive>
      Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    props: [
      { name: "DropdownMenu.onAction", type: "(value: string) => unknown" },
      {
        name: "DropdownMenuContent.side",
        type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
        default: '"bottom"',
      },
      { name: "DropdownMenuItem.destructive", type: "boolean", default: "false" },
      { name: "DropdownMenuItem.shortcut", type: "string" },
    ],
  },
  {
    id: "context-menu",
    name: "Context Menu",
    group: "actions",
    docs: "menu",
    usage: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

<ContextMenu onAction={run}>
  <ContextMenuTrigger tabIndex={0}>notes.md</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem value="open">Open</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    props: [
      { name: "ContextMenu.onAction", type: "(value: string) => unknown" },
      { name: "ContextMenuTrigger.tabIndex", type: "number" },
      { name: "ContextMenuTrigger.disabled", type: "boolean", default: "false" },
    ],
  },
  {
    id: "command",
    name: "Command",
    group: "actions",
    docs: "command",
    usage: `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

<Command onAction={open}>
  <CommandInput placeholder="Search" />
  <CommandEmpty>Nothing found.</CommandEmpty>
  <CommandList>
    <CommandGroup heading="Pages">
      <CommandItem value="color">Color</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    props: [
      { name: "Command.onAction", type: "(value: string) => unknown" },
      {
        name: "Command.filter",
        type: '"fuzzy" | "contains" | "startsWith" | function',
        default: '"fuzzy"',
      },
      { name: "CommandGroup.heading", type: "string" },
      { name: "CommandItem.keywords", type: "string[]" },
    ],
  },
  {
    id: "field",
    name: "Field",
    group: "forms",
    docs: "field",
    usage: `import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";

<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <Input type="email" required />
  <FieldDescription>Used to sign in.</FieldDescription>
  <FieldError match="valueMissing">Enter your email.</FieldError>
</Field>`,
    props: [
      { name: "Field.orientation", type: '"vertical" | "horizontal"', default: '"vertical"' },
      { name: "Field.invalid", type: "boolean" },
      { name: "Field.name", type: "string" },
      { name: "FieldError.match", type: "keyof ValidityState | true" },
    ],
  },
  {
    id: "input",
    name: "Input",
    group: "forms",
    docs: "input",
    usage: `import { Input, InputClear, InputGroup } from "@/components/ui/input";

<InputGroup>
  <Search aria-hidden="true" />
  <Input type="search" aria-label="Search notes" />
  <InputClear label="Clear" />
</InputGroup>`,
    props: [
      { name: "Input.onValueChange", type: "(value: string) => void" },
      { name: "InputClear.label", type: "string" },
    ],
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "forms",
    docs: "textarea",
    usage: `import { Textarea } from "@/components/ui/textarea";

<Textarea autoResize rows={2} aria-label="Note" />`,
    props: [
      { name: "autoResize", type: "boolean", default: "false" },
      { name: "onValueChange", type: "(value: string) => void" },
    ],
  },
  {
    id: "select",
    name: "Select",
    group: "forms",
    docs: "select",
    usage: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

<Select defaultValue="week">
  <SelectTrigger aria-label="Period">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="week">This week</SelectItem>
    <SelectItem value="month">This month</SelectItem>
  </SelectContent>
</Select>`,
    props: [
      { name: "Select.value", type: "string | null" },
      { name: "Select.onValueChange", type: "(value: string | null) => void" },
      { name: "Select.placeholder", type: "string" },
      { name: "SelectItem.disabled", type: "boolean", default: "false" },
    ],
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "forms",
    docs: "checkbox",
    usage: `import { Checkbox } from "@/components/ui/checkbox";

<Field orientation="horizontal">
  <Checkbox name="drafts" />
  <FieldLabel>Include drafts</FieldLabel>
</Field>`,
    props: [
      { name: "checked", type: 'boolean | "indeterminate"' },
      { name: "onCheckedChange", type: "(checked: boolean) => void" },
    ],
  },
  {
    id: "switch",
    name: "Switch",
    group: "forms",
    docs: "switch",
    usage: `import { Switch } from "@/components/ui/switch";

<Field orientation="horizontal">
  <FieldLabel>Reading mode</FieldLabel>
  <Switch checked={reading} onCheckedChange={setReading} />
</Field>`,
    props: [
      { name: "checked", type: "boolean" },
      { name: "onCheckedChange", type: "(checked: boolean) => void" },
    ],
  },
  {
    id: "segmented-control",
    name: "Segmented Control",
    group: "forms",
    docs: "segmented-control",
    usage: `import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

<SegmentedControl aria-label="View" defaultValue="list">
  <SegmentedControlItem value="list">List</SegmentedControlItem>
  <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
</SegmentedControl>`,
    props: [
      { name: "aria-label", type: "string" },
      { name: "value", type: "string | null" },
      { name: "onValueChange", type: "(value: string, details) => void" },
    ],
  },
  {
    id: "calendar",
    name: "Calendar",
    group: "forms",
    docs: "calendar",
    usage: `import { Calendar } from "@/components/ui/calendar";

<Calendar
  value={date}
  onValueChange={setDate}
  previousLabel="Previous month"
  nextLabel="Next month"
/>`,
    props: [
      { name: "mode", type: '"single" | "multiple" | "range"', default: '"single"' },
      { name: "value", type: "string | string[] | null" },
      { name: "onValueChange", type: "(value) => void" },
      { name: "unavailable", type: "DateMatchers" },
      { name: "previousLabel, nextLabel", type: "string" },
    ],
  },
  {
    id: "date-picker",
    name: "Date Picker",
    group: "forms",
    docs: "date-picker",
    usage: `import { DatePicker } from "@/components/ui/date-picker";

<DatePicker
  label="Due date"
  triggerLabel="Open calendar"
  previousLabel="Previous month"
  nextLabel="Next month"
/>`,
    props: [
      { name: "label", type: "string" },
      { name: "triggerLabel", type: "string" },
      { name: "value", type: "string | null" },
      { name: "min, max", type: "string" },
    ],
  },
  {
    id: "status",
    name: "Status",
    group: "feedback",
    usage: `import { Status } from "@/components/ui/status";

<Status tone="success">Changes saved</Status>`,
    props: [{ name: "tone", type: '"info" | "success" | "warning" | "error"' }],
  },
  {
    id: "alert",
    name: "Alert",
    group: "feedback",
    usage: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert tone="warning">
  <AlertTitle>Storage is almost full</AlertTitle>
  <AlertDescription>9.4 of 10 GB used.</AlertDescription>
</Alert>`,
    props: [{ name: "tone", type: '"info" | "success" | "warning" | "error"', default: '"info"' }],
  },
  {
    id: "toast",
    name: "Toast",
    group: "feedback",
    docs: "toast",
    usage: `import { toast, Toaster } from "@/components/ui/toast";

// Once, near the root of the app.
<Toaster label="Notifications" closeLabel="Close" />;

toast.success("Note archived", {
  action: { label: "Undo", onAction: restore },
});`,
    props: [
      { name: "toast()", type: "(title: string, options?) => string" },
      { name: "options.description", type: "string" },
      { name: "options.action", type: "{ label: string; onAction: () => void }" },
      { name: "Toaster.label, closeLabel", type: "string" },
    ],
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "feedback",
    docs: "dialog",
    usage: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
  <DialogContent closeLabel="Close">
    <DialogHeader>
      <DialogTitle>Rename note</DialogTitle>
    </DialogHeader>
    <Input aria-label="Name" />
    <DialogFooter>
      <DialogClose render={<Button />}>Save</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    props: [
      { name: "Dialog.open", type: "boolean" },
      { name: "Dialog.onOpenChange", type: "(open: boolean) => void" },
      { name: "Dialog.presentation", type: '"dialog" | "sheet" | "auto"', default: '"dialog"' },
      { name: "DialogContent.size", type: '"default" | "reading"', default: '"default"' },
      { name: "DialogContent.closeLabel", type: "string" },
    ],
  },
  {
    id: "alert-dialog",
    name: "Alert Dialog",
    group: "feedback",
    docs: "alert-dialog",
    usage: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete this note?</AlertDialogTitle>
    <AlertDialogFooter>
      <AlertDialogCancel>Keep</AlertDialogCancel>
      <AlertDialogAction onClick={remove}>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    props: [
      { name: "AlertDialog.open", type: "boolean" },
      { name: "AlertDialog.onOpenChange", type: "(open: boolean) => void" },
      { name: "AlertDialogAction.onClick", type: "(event) => unknown" },
    ],
  },
  {
    id: "popover",
    name: "Popover",
    group: "feedback",
    docs: "popover",
    usage: `import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Share this note</PopoverTitle>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
    props: [
      {
        name: "PopoverContent.side",
        type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
        default: '"bottom"',
      },
      { name: "PopoverContent.align", type: '"start" | "center" | "end"', default: '"center"' },
      { name: "Popover.onOpenChange", type: "(open: boolean) => void" },
    ],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "feedback",
    docs: "tooltip",
    usage: `import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />}>Publish</TooltipTrigger>
  <TooltipContent>Visible to anyone with the link</TooltipContent>
</Tooltip>`,
    props: [
      { name: "Tooltip.delay", type: "number", default: "600" },
      { name: "Tooltip.toggleable", type: "boolean", default: "false" },
      {
        name: "TooltipContent.side",
        type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
        default: '"top"',
      },
    ],
  },
  {
    id: "progress",
    name: "Progress",
    group: "feedback",
    docs: "progress",
    usage: `import { Progress } from "@/components/ui/progress";

<Progress label="Uploading photos" value={40} />`,
    props: [
      { name: "label", type: "string" },
      { name: "value", type: "number | null" },
    ],
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "feedback",
    usage: `import { Spinner } from "@/components/ui/spinner";

<Button disabled>
  <Spinner />
  Saving
</Button>`,
    props: [],
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "feedback",
    usage: `import { Skeleton } from "@/components/ui/skeleton";

<Skeleton style={{ width: "60%" }} />`,
    props: [{ name: "style", type: "CSSProperties" }],
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "display",
    docs: "avatar",
    usage: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<Avatar>
  <AvatarImage src="/avatar.webp" alt="" />
  <AvatarFallback>M</AvatarFallback>
</Avatar>`,
    props: [{ name: "Avatar.size", type: '"sm" | "default" | "lg"', default: '"default"' }],
  },
  {
    id: "badge",
    name: "Badge",
    group: "display",
    usage: `import { Badge } from "@/components/ui/badge";

<Badge variant="outline">Draft</Badge>`,
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "success" | "warning" | "destructive"',
        default: '"secondary"',
      },
    ],
  },
  {
    id: "card",
    name: "Card",
    group: "display",
    usage: `import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Weekly backup</CardTitle>
    <CardDescription>Last run on Sunday</CardDescription>
    <CardAction>
      <IconButton icon={Ellipsis} label="More" />
    </CardAction>
  </CardHeader>
  <CardContent>128 files, 2.4 GB</CardContent>
  <CardFooter>
    <Button>Run now</Button>
  </CardFooter>
</Card>`,
    props: [],
  },
  {
    id: "code-block",
    name: "Code Block",
    group: "display",
    usage: `import { CodeBlock } from "@/components/ui/code-block";

<CodeBlock
  title="theme.css"
  code={source}
  highlightLines={[2]}
  labels={{ copy: "Copy", copied: "Copied", copyFailed: "Could not copy" }}
/>`,
    props: [
      { name: "title", type: "string" },
      { name: "code", type: "string" },
      { name: "highlightLines", type: "number[]", default: "[]" },
      { name: "labels", type: "{ copy, copied, copyFailed: string }" },
    ],
  },
  {
    id: "collapsible",
    name: "Collapsible",
    group: "display",
    docs: "collapsible",
    usage: `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

<Collapsible>
  <CollapsibleTrigger>3 changed files</CollapsibleTrigger>
  <CollapsibleContent>src/app.tsx</CollapsibleContent>
</Collapsible>`,
    props: [
      { name: "defaultOpen", type: "boolean", default: "false" },
      { name: "onOpenChange", type: "(open: boolean) => void" },
    ],
  },
  {
    id: "kbd",
    name: "Kbd",
    group: "display",
    usage: `import { Kbd } from "@/components/ui/kbd";

<Kbd>⌘</Kbd> <Kbd>K</Kbd>`,
    props: [],
  },
  {
    id: "separator",
    name: "Separator",
    group: "display",
    docs: "separator",
    usage: `import { Separator } from "@/components/ui/separator";

<Separator orientation="vertical" />`,
    props: [{ name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' }],
  },
  {
    id: "table",
    name: "Table",
    group: "display",
    usage: `import { Table } from "@/components/ui/table";

<Table>
  <thead>
    <tr>
      <th>Commit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Update icons</td>
    </tr>
  </tbody>
</Table>`,
    props: [],
  },
  {
    id: "timeline",
    name: "Timeline",
    group: "display",
    docs: "timeline",
    usage: `import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

<Timeline aria-label="Deploys">
  <TimelineItem status="complete">
    <TimelineTitle>Deployed</TimelineTitle>
    <TimelineTime dateTime="2026-09-12T14:32">14:32</TimelineTime>
    <TimelineDescription>Took 48 seconds.</TimelineDescription>
  </TimelineItem>
</Timeline>`,
    props: [
      { name: "TimelineItem.status", type: '"complete" | "current" | "upcoming"' },
      { name: "TimelineTime.dateTime", type: "string" },
    ],
  },
  {
    id: "file-tree",
    name: "File Tree",
    group: "display",
    docs: "tree",
    usage: `import { FileTree } from "@/components/ui/file-tree";

<FileTree
  aria-label="Project files"
  paths={["src/main.tsx", "package.json"]}
  defaultExpanded={["src"]}
  onAction={open}
/>`,
    props: [
      { name: "paths", type: "string[]" },
      { name: "defaultValue", type: "string | null" },
      { name: "defaultExpanded", type: "string[]" },
      { name: "onAction", type: "(value: string) => unknown" },
    ],
  },
  {
    id: "heatmap",
    name: "Heatmap",
    group: "display",
    usage: `import { Heatmap } from "@/components/ui/heatmap";

<Heatmap
  label="Notes written this year"
  days={[{ date: "2026-09-12", value: 3 }]}
  locale="en"
/>`,
    props: [
      { name: "label", type: "string" },
      { name: "days", type: "{ date: string; value: number }[]" },
      { name: "locale", type: "string" },
    ],
  },
  {
    id: "message",
    name: "Message",
    group: "display",
    usage: `import {
  Message,
  MessageContent,
  MessageFooter,
  MessageInput,
  MessageList,
} from "@/components/ui/message";

<MessageList aria-label="Conversation">
  <Message align="end">
    <MessageContent>Which font is this?</MessageContent>
    <MessageFooter>14:32</MessageFooter>
  </Message>
</MessageList>
<MessageInput placeholder="Write a message" sendLabel="Send" onSend={send} />`,
    props: [
      { name: "Message.align", type: '"start" | "end"', default: '"start"' },
      { name: "MessageInput.onSend", type: "(text: string) => void" },
      { name: "MessageInput.disabled", type: "boolean", default: "false" },
    ],
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "navigation",
    usage: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

<Breadcrumb aria-label="Breadcrumb">
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/notes">Notes</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Typography</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    props: [{ name: "Breadcrumb.aria-label", type: "string" }],
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "navigation",
    docs: "tabs",
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="preview">
  <TabsList aria-label="View">
    <TabsTrigger value="preview">Preview</TabsTrigger>
    <TabsTrigger value="code">Code</TabsTrigger>
  </TabsList>
  <TabsContent value="preview">…</TabsContent>
  <TabsContent value="code">…</TabsContent>
</Tabs>`,
    props: [
      { name: "Tabs.value", type: "string" },
      { name: "Tabs.onValueChange", type: "(value: string) => void" },
      { name: "TabsTrigger.disabled", type: "boolean", default: "false" },
    ],
  },
] as const satisfies {
  id: string;
  name: string;
  group: string;
  /** The page of the UI SDK primitive it is built on. */
  docs?: string;
  usage: string;
  props: readonly Prop[];
}[];

export type ComponentId = (typeof library)[number]["id"];
