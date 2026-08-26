export * from './domain';

// UI Helper Types (Legacy compatibility)
export interface MetricItem {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: string;
  iconColor?: string;
  progressValue?: number;
  accentColor?: string;
}
