import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, TrendingUp, Clock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { TimeSlot } from '@/lib/types';

interface AiInsightsProps {
  suggestedSlot: TimeSlot;
  successProbability: number;
}

const AiInsights = ({ suggestedSlot, successProbability }: AiInsightsProps) => {
  const probabilityColor = successProbability >= 85 ? 'text-success' : successProbability >= 70 ? 'text-warning' : 'text-destructive';

  return (
    <Card className="border-primary/20 shadow-card overflow-hidden">
      <div className="h-1 gradient-primary" />
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          AI Delivery Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-accent" />
            <span className="text-muted-foreground">Best Time Slot</span>
          </div>
          <span className="font-semibold text-foreground">{suggestedSlot}</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-muted-foreground">Success Probability</span>
            </div>
            <span className={`font-bold text-lg ${probabilityColor}`}>{successProbability}%</span>
          </div>
          <Progress value={successProbability} className="h-2" />
        </div>

        <p className="text-xs text-muted-foreground bg-secondary rounded-lg p-3">
          💡 Based on recipient's delivery history and area patterns, the <strong>{suggestedSlot}</strong> slot has the highest success rate.
        </p>
      </CardContent>
    </Card>
  );
};

export default AiInsights;
