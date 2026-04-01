// src/components/dashboard/StatsCard.tsx
import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'critical';
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
}: StatsCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary/10 text-primary border border-primary/20';
      case 'secondary':
        return 'bg-secondary/10 text-secondary border border-secondary/20';
      case 'success':
        return 'bg-success/10 text-success border border-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border border-warning/20';
      case 'critical':
        return 'bg-critical/10 text-critical border border-critical/20';
      default:
        return 'bg-muted text-muted-foreground border border-transparent';
    }
  };

  return (
    <Card className="relative overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">{value}</span>
              {subtitle && (
                <span className="text-sm text-muted-foreground">{subtitle}</span>
              )}
            </div>
            {trend && (
              <p
                className={cn(
                  'text-xs font-medium',
                  trend.isPositive ? 'text-success' : 'text-critical'
                )}
              >
                <span aria-hidden="true">{trend.isPositive ? '↑' : '↓'}</span>{' '}
                {Math.abs(trend.value)}% from average
              </p>
            )}
          </div>
          <div
            className={cn(
              'p-3 rounded-xl flex items-center justify-center',
              getVariantStyles()
            )}
            aria-label={`${title} icon`}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}