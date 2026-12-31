import type { ComponentDoc, DemoText } from "./doc.ts";
import button from "./button/button.doc.ts";
import iconButton from "./icon-button/icon-button.doc.ts";
import buttonGroup from "./button-group/button-group.doc.ts";
import toggle from "./toggle/toggle.doc.ts";
import dropdownMenu from "./dropdown-menu/dropdown-menu.doc.ts";
import contextMenu from "./context-menu/context-menu.doc.ts";
import command from "./command/command.doc.ts";
import field from "./field/field.doc.ts";
import input from "./input/input.doc.ts";
import numberInput from "./number-input/number-input.doc.ts";
import inputOtp from "./input-otp/input-otp.doc.ts";
import textarea from "./textarea/textarea.doc.ts";
import select from "./select/select.doc.ts";
import combobox from "./combobox/combobox.doc.ts";
import checkbox from "./checkbox/checkbox.doc.ts";
import radioGroup from "./radio-group/radio-group.doc.ts";
import switchDoc from "./switch/switch.doc.ts";
import slider from "./slider/slider.doc.ts";
import segmentedControl from "./segmented-control/segmented-control.doc.ts";
import calendar from "./calendar/calendar.doc.ts";
import datePicker from "./date-picker/date-picker.doc.ts";
import status from "./status/status.doc.ts";
import alert from "./alert/alert.doc.ts";
import toast from "./toast/toast.doc.ts";
import dialog from "./dialog/dialog.doc.ts";
import alertDialog from "./alert-dialog/alert-dialog.doc.ts";
import drawer from "./drawer/drawer.doc.ts";
import popover from "./popover/popover.doc.ts";
import hoverCard from "./hover-card/hover-card.doc.ts";
import tooltip from "./tooltip/tooltip.doc.ts";
import progress from "./progress/progress.doc.ts";
import spinner from "./spinner/spinner.doc.ts";
import skeleton from "./skeleton/skeleton.doc.ts";
import empty from "./empty/empty.doc.ts";
import avatar from "./avatar/avatar.doc.ts";
import badge from "./badge/badge.doc.ts";
import tag from "./tag/tag.doc.ts";
import card from "./card/card.doc.ts";
import item from "./item/item.doc.ts";
import carousel from "./carousel/carousel.doc.ts";
import codeBlock from "./code-block/code-block.doc.ts";
import collapsible from "./collapsible/collapsible.doc.ts";
import accordion from "./accordion/accordion.doc.ts";
import kbd from "./kbd/kbd.doc.ts";
import separator from "./separator/separator.doc.ts";
import resizable from "./resizable/resizable.doc.ts";
import scrollArea from "./scroll-area/scroll-area.doc.ts";
import table from "./table/table.doc.ts";
import timeline from "./timeline/timeline.doc.ts";
import fileTree from "./file-tree/file-tree.doc.ts";
import heatmap from "./heatmap/heatmap.doc.ts";
import message from "./message/message.doc.ts";
import breadcrumb from "./breadcrumb/breadcrumb.doc.ts";
import pagination from "./pagination/pagination.doc.ts";
import tabs from "./tabs/tabs.doc.ts";
import navigationMenu from "./navigation-menu/navigation-menu.doc.ts";
import menubar from "./menubar/menubar.doc.ts";

/** Every component, in the order the site lists them. */
export const docs: ComponentDoc<string, DemoText>[] = [
  button,
  iconButton,
  buttonGroup,
  toggle,
  dropdownMenu,
  contextMenu,
  command,
  field,
  input,
  numberInput,
  inputOtp,
  textarea,
  select,
  combobox,
  checkbox,
  radioGroup,
  switchDoc,
  slider,
  segmentedControl,
  calendar,
  datePicker,
  status,
  alert,
  toast,
  dialog,
  alertDialog,
  drawer,
  popover,
  hoverCard,
  tooltip,
  progress,
  spinner,
  skeleton,
  empty,
  avatar,
  badge,
  tag,
  card,
  item,
  carousel,
  codeBlock,
  collapsible,
  accordion,
  kbd,
  separator,
  resizable,
  scrollArea,
  table,
  timeline,
  fileTree,
  heatmap,
  message,
  breadcrumb,
  pagination,
  tabs,
  navigationMenu,
  menubar,
];
