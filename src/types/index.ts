export interface RootLayoutProps {
  children: React.ReactNode
}

// ── Navigation ──

export interface NavTabProps {
  label: string
  icon?: React.ReactNode
  href: string
  isActive: boolean
}

export interface SearchBarProps {
  placeholder: string
  shortcutKey?: string
}

export interface UserAvatarProps {
  src: string
  alt: string
  status?: "online" | "offline"
}

export interface IconButtonProps {
  icon: React.ReactNode
  onClick?: () => void
  badge?: number
}

export interface TopNavbarProps {
  logo: React.ReactNode
  navItems: { label: string; href: string }[]
  activeTab: string
  searchPlaceholder?: string
  searchShortcut?: string
  actions?: React.ReactNode
}

// ── Layout ──

export interface PageHeaderProps {
  title: string
  description?: string
  actions?: React.ReactNode
}

export interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: string
}

export interface SectionHeaderProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

// ── UI ──

export type ButtonVariant = "primary" | "secondary" | "ghost" | "oauth"

export interface ButtonProps {
  variant?: ButtonVariant
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
  fullWidth?: boolean
  disabled?: boolean
  onClick?: () => void
  type?: "button" | "submit"
  children: React.ReactNode
  className?: string
}

export interface TextInputProps {
  label?: string
  placeholder?: string
  type?: "text" | "email" | "password"
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  name?: string
}

export interface CheckboxProps {
  label: string
  checked?: boolean
  onChange?: (checked: boolean) => void
}

export interface DropdownOption {
  label: string
  value: string
}

export interface DropdownProps {
  label?: string
  options: DropdownOption[]
  value?: string
  onChange?: (value: string) => void
}

export interface TabsProps {
  items: { label: string; value: string }[]
  activeItem: string
  onChange: (value: string) => void
}

export interface DividerProps {
  text?: string
}

// ── Charts ──

export interface ChartDataPoint {
  label: string
  value?: number
  [key: string]: unknown
}

export interface LineChartProps {
  data: ChartDataPoint[]
  highlightPoint?: string
  tabs?: { label: string; value: string }[]
  activeTab?: string
  onTabChange?: (value: string) => void
}

export interface AreaChartProps {
  data: ChartDataPoint[]
  height?: number
  color?: string
}

export interface BarChartProps {
  data: ChartDataPoint[]
  grouped?: boolean
  legend?: { label: string; color: string }[]
  height?: number
}

export interface ProgressBarSegment {
  label: string
  value: number
  percentage: number
  color: string
}

export interface ProgressBarStackedProps {
  segments: ProgressBarSegment[]
}

export interface ContributionHeatmapProps {
  data: number[][]
  period?: string
  legend?: string
}

// ── Data Display ──

export interface StatTrend {
  direction: "up" | "down" | "flat"
  value: string
}

export interface StatCardProps {
  label: string
  value: string
  icon?: React.ReactNode
  trend?: StatTrend
}

export interface DataTableColumn {
  key: string
  header: string
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode
}

export interface DataTablePagination {
  current: number
  total: number
  onNext?: () => void
  onPrev?: () => void
}

export interface DataTableProps {
  columns: DataTableColumn[]
  rows: Record<string, unknown>[]
  onRowClick?: (row: Record<string, unknown>) => void
  pagination?: DataTablePagination
}

export interface DataTablePagination {
  current: number
  total: number
  onNext?: () => void
  onPrev?: () => void
}

export interface LanguageBadgeProps {
  language: string
}

export interface StatusBadgeProps {
  status: "passed" | "running" | "failed" | "in-progress"
}

export interface MetricBoxProps {
  label: string
  value: string
  valueColor?: string
  suffix?: string
}

export interface DeveloperMetric {
  label: string
  value: string
  color: "positive" | "negative" | "neutral"
}

export interface DeveloperCardProps {
  avatar: string
  name: string
  role: string
  isOnline: boolean
  metrics: DeveloperMetric[]
  tag?: string
}

export interface PipelineStatusItemProps {
  name: string
  buildNumber: string
  timestamp: string
  status: "passed" | "running" | "failed" | "in-progress"
  duration?: string
  failReason?: string
}

export interface ActivityFeedItemProps {
  avatar: string
  actorName: string
  actionType: string
  referenceId?: string
  description: string
  timestamp: string
  indicatorColor?: string
}

export interface AISummaryBannerProps {
  content: string
}

// ── Feedback ──

export interface LiveIndicatorDotProps {
  pulse?: boolean
}

export interface TrendIndicatorProps {
  direction: "up" | "down" | "flat"
  value: string
}

export interface TrustBadgeItemProps {
  icon: React.ReactNode
  title: string
  description: string
}

// ── Branding ──

export interface BrandHeaderProps {
  appName: string
  tagline: string
}

export interface AuthCardProps {
  children: React.ReactNode
}

export interface LegalFooterLink {
  label: string
  href: string
}

export interface LegalFooterProps {
  links: LegalFooterLink[]
  copyrightText: string
  version: string
}
