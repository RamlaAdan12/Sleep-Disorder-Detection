import { Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function PrivacyBadge() {
  return (
    <Badge 
      variant="outline" 
      className="gap-1.5 bg-success/10 text-success border-success/30 hover:bg-success/15 transition-colors"
    >
      <Shield className="h-3 w-3" />
      <span className="text-xs font-medium">Anonymized Data</span>
    </Badge>
  );
}