import { Card, CardContent } from '@/components/ui/card';

function StatCard({
  icon: Icon,
  label,
  count,
  color,
}: {
  icon: React.ElementType;
  label: string;
  count: number;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    sky: 'bg-accent/10 text-accent border-accent/20',
    violet: 'bg-accent/10 text-accent border-accent/20',
    amber: 'bg-accent/10 text-accent border-accent/20',
    emerald: 'bg-accent/10 text-accent border-accent/20',
    rose: 'bg-accent/10 text-accent border-accent/20',
  };

  return (
    <Card className={`border ${colorClasses[color]} bg-card`}>
      <CardContent className="flex items-center gap-3 p-4">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{count}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default StatCard;
