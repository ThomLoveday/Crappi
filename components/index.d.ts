import type * as React from 'react';

/** Hand-drawn button. One primary per screen. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  /** Leading icon; with no children the button becomes icon-only (give it aria-label). */
  icon?: IconName;
}
export declare function Button(props: ButtonProps): React.ReactElement;

/** Labelled text input or textarea with hint or error. */
export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  multiline?: boolean;
  rows?: number;
  /** Leading icon inside the box. */
  icon?: IconName;
}
export declare function TextField(props: TextFieldProps): React.ReactElement;

/** Labelled native select in a sketched box. */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  placeholder?: string;
  error?: string;
  options: Array<string | { value: string; label?: string }>;
}
export declare function Select(props: SelectProps): React.ReactElement;

/** Hand-drawn checkbox or radio with its label. */
export interface ChoiceProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: 'checkbox' | 'radio';
  label?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function Choice(props: ChoiceProps): React.ReactElement;

/** Checkbox or radio question, laid out like TextField and Select. */
export interface ChoiceGroupProps {
  label: React.ReactNode;
  type?: 'checkbox' | 'radio';
  options: Array<string | { value: string; label?: string; disabled?: boolean }>;
  /** One value for radios, an array for checkboxes. */
  defaultValue?: string | string[];
  hint?: string;
  error?: string;
  inline?: boolean;
  name?: string;
  disabled?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  id?: string;
  className?: string;
}
export declare function ChoiceGroup(props: ChoiceGroupProps): React.ReactElement;

/** Sketched box grouping one thing. */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number | string;
}
export declare function Card(props: CardProps): React.ReactElement;

/** Crossed box standing in for an image, map, chart or video. */
export interface ImagePlaceholderProps {
  width?: number | string;
  height?: number | string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ImagePlaceholder(props: ImagePlaceholderProps): React.ReactElement;

/** Squiggled lines standing in for body copy not under review. */
export interface TextLinesProps {
  lines?: number;
  widths?: number[];
  heading?: boolean;
  seed?: number;
  width?: number | string;
  className?: string;
}
export declare function TextLines(props: TextLinesProps): React.ReactElement;

/** Top bar: placeholder logo, product name, sections, actions. */
export interface NavBarProps {
  brand?: string;
  items: Array<string | { label: string }>;
  active?: string;
  actions?: React.ReactNode;
  onNavigate?: (label: string) => void;
  ariaLabel?: string;
  className?: string;
}
export declare function NavBar(props: NavBarProps): React.ReactElement;

/** Parallel views of one record. */
export interface TabsProps {
  items: Array<string | { label: string; content?: React.ReactNode }>;
  active?: string;
  defaultActive?: string;
  onChange?: (label: string) => void;
  className?: string;
}
export declare function Tabs(props: TabsProps): React.ReactElement;

/** Rows of records with optional selection, sorting, row menus and paging. */
export interface TableColumn { label: string; sortable?: boolean; align?: 'left' | 'right' | 'center'; }
export interface TableProps {
  columns: Array<string | TableColumn>;
  rows: React.ReactNode[][];
  selectable?: boolean;
  defaultSelectedRows?: number[];
  selectedRows?: number[];
  onSelectionChange?: (rows: number[]) => void;
  sort?: { column: string; direction?: 'ascending' | 'descending' };
  onSort?: (column: string) => void;
  rowActions?: ActionMenuItem[];
  pagination?: PaginationProps;
  /** Shades one row (index) without checkboxes. */
  selected?: number;
  caption?: string;
  emptyState?: React.ReactNode;
  className?: string;
}
export declare function Table(props: TableProps): React.ReactElement;

/** Floating confirmation with a flat pencil shadow. */
export interface DialogProps {
  title: React.ReactNode;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  /** null hides the close cross. Escape also calls it. */
  onClose?: (() => void) | null;
  /** Default true: focus moves in when it mounts. */
  autoFocus?: boolean;
  /** Default true: Tab stays inside. */
  modal?: boolean;
  /** Use role="alertdialog" for urgent confirmations. */
  alert?: boolean;
  width?: number | string;
  className?: string;
}
export declare function Dialog(props: DialogProps): React.ReactElement;

/** Small status or category label. */
export interface TagProps {
  variant?: 'soft' | 'outline' | 'solid';
  children?: React.ReactNode;
  className?: string;
}
export declare function Tag(props: TagProps): React.ReactElement;

/** Person placeholder: outline or initials. */
export interface AvatarProps {
  size?: number;
  initials?: string;
  label?: string;
  className?: string;
}
export declare function Avatar(props: AvatarProps): React.ReactElement;

/** Facilitator's sticky note, optionally numbered. */
export interface AnnotationProps {
  n?: number;
  tilt?: 'left' | 'right' | 'none';
  width?: number | string;
  children?: React.ReactNode;
  className?: string;
}
export declare function Annotation(props: AnnotationProps): React.ReactElement;

/** Numbered circle for sequencing a workflow. */
export interface StepMarkerProps {
  n: number | string;
  label?: string;
  variant?: 'solid' | 'outline';
  className?: string;
}
export declare function StepMarker(props: StepMarkerProps): React.ReactElement;

/** Hand-drawn connector between screens or from a note to its subject. */
export interface ArrowProps {
  direction?: 'right' | 'down' | 'left' | 'up';
  length?: number;
  label?: string;
  dashed?: boolean;
  className?: string;
}
export declare function Arrow(props: ArrowProps): React.ReactElement;

/** Connected pencil step bar for progress inside the product. */
export interface StepperProps {
  steps: Array<string | { label: string; hint?: string }>;
  /** The step the person is on, counting from 1. */
  current: number;
  orientation?: 'horizontal' | 'vertical';
  ariaLabel?: string;
  className?: string;
}
export declare function Stepper(props: StepperProps): React.ReactElement;

export type IconName = 'search' | 'bell' | 'menu' | 'more' | 'user' | 'users' | 'settings' | 'home' | 'close' | 'check' | 'plus' | 'minus' | 'edit' | 'trash' | 'filter' | 'calendar' | 'clock' | 'mail' | 'message' | 'phone' | 'send' | 'attach' | 'link' | 'external' | 'upload' | 'download' | 'file' | 'folder' | 'lock' | 'view' | 'location' | 'star' | 'info' | 'alert' | 'help' | 'back' | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'chevron-up' | 'sort';
/** Generic pencil icon on a 24px grid. */
export interface IconProps {
  name: IconName;
  size?: number;
  /** Accessible name when the icon stands alone. */
  label?: string;
  weight?: number;
  className?: string;
}
export declare function Icon(props: IconProps): React.ReactElement;

/** Left-hand menu of a B2B tool. */
export interface SideNavItem { label: string; icon?: IconName; count?: number | string; }
export interface SideNavProps {
  brand?: string;
  sections?: Array<{ title?: string; items: Array<string | SideNavItem> }>;
  items?: Array<string | SideNavItem>;
  active?: string;
  collapsed?: boolean;
  footer?: React.ReactNode;
  height?: number | string;
  onNavigate?: (label: string) => void;
  ariaLabel?: string;
  className?: string;
}
export declare function SideNav(props: SideNavProps): React.ReactElement;

/** Trail of where a screen sits; last item is the current page. */
export interface BreadcrumbsProps { items: string[]; onNavigate?: (label: string) => void; className?: string; }
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement;

/** Title band at the top of a screen. */
export interface PageHeaderProps {
  title: React.ReactNode;
  breadcrumbs?: string[];
  description?: React.ReactNode;
  tags?: React.ReactNode;
  actions?: React.ReactNode;
  onNavigate?: (label: string) => void;
  className?: string;
}
export declare function PageHeader(props: PageHeaderProps): React.ReactElement;

/** A record beside its list. Escape calls onClose. */
export interface SidePanelProps {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  onClose?: (() => void) | null;
  width?: number | string;
  height?: number | string;
  className?: string;
}
export declare function SidePanel(props: SidePanelProps): React.ReactElement;

/** Sketched browser window around a screen. */
export interface BrowserFrameProps { url?: string; width?: number | string; height?: number | string; children?: React.ReactNode; className?: string; }
export declare function BrowserFrame(props: BrowserFrameProps): React.ReactElement;

/** Search, filters and actions above a list; bulk actions when rows are selected. */
export interface FilterBarProps {
  search?: boolean;
  searchPlaceholder?: string;
  searchLabel?: string;
  searchValue?: string;
  filters?: Array<{ label: string; value?: string; onClick?: () => void }>;
  onClearFilters?: () => void;
  resultCount?: React.ReactNode;
  actions?: React.ReactNode;
  selectedCount?: number;
  bulkActions?: React.ReactNode;
  onClearSelection?: () => void;
  ariaLabel?: string;
  className?: string;
}
export declare function FilterBar(props: FilterBarProps): React.ReactElement;

/** Page controls under a list. */
export interface PaginationProps {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  total?: number;
  pageSize?: number;
  itemLabel?: string;
  onChange?: (page: number) => void;
  ariaLabel?: string;
  className?: string;
}
export declare function Pagination(props: PaginationProps): React.ReactElement;

/** A record's facts as label and value pairs. */
export interface DetailsProps {
  items: Array<{ label: React.ReactNode; value?: React.ReactNode }>;
  columns?: 1 | 2;
  emptyText?: string;
  className?: string;
}
export declare function Details(props: DetailsProps): React.ReactElement;

/** What shows when a list or area has nothing in it. */
export interface EmptyStateProps {
  title: React.ReactNode;
  icon?: IconName;
  message?: React.ReactNode;
  actions?: React.ReactNode;
  boxed?: boolean;
  headingLevel?: 2 | 3 | 4;
  className?: string;
}
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;

/** A button that opens a short list of actions. */
export interface ActionMenuItem { label?: string; icon?: IconName; disabled?: boolean; divider?: boolean; onSelect?: () => void; }
export interface ActionMenuProps {
  items: ActionMenuItem[];
  label?: string;
  ariaLabel?: string;
  menuLabel?: string;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  align?: 'left' | 'right';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (label: string) => void;
  className?: string;
}
export declare function ActionMenu(props: ActionMenuProps): React.ReactElement;

declare global {
  interface Window {
    Crappi: {
      Button: typeof Button; TextField: typeof TextField; Select: typeof Select; Choice: typeof Choice; ChoiceGroup: typeof ChoiceGroup;
      Card: typeof Card; ImagePlaceholder: typeof ImagePlaceholder; TextLines: typeof TextLines;
      NavBar: typeof NavBar; Tabs: typeof Tabs; Table: typeof Table; Dialog: typeof Dialog; Tag: typeof Tag;
      Avatar: typeof Avatar; Annotation: typeof Annotation; StepMarker: typeof StepMarker; Arrow: typeof Arrow;
      Stepper: typeof Stepper; Icon: typeof Icon & { names: IconName[] };
      SideNav: typeof SideNav; Breadcrumbs: typeof Breadcrumbs; PageHeader: typeof PageHeader; SidePanel: typeof SidePanel;
      BrowserFrame: typeof BrowserFrame; FilterBar: typeof FilterBar; Pagination: typeof Pagination; Details: typeof Details;
      EmptyState: typeof EmptyState; ActionMenu: typeof ActionMenu;
    };
  }
}
