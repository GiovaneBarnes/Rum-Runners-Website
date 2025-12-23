import { Card, CardContent } from '@/components/ui/card';

interface ReviewCardProps {
  name: string;
  date: string;
  quote: string;
  source: string;
}

export function ReviewCard({ name, date, quote, source }: ReviewCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="font-semibold text-gray-900">{name}</h4>
            <p className="text-sm text-gray-500">{date}</p>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {source}
          </span>
        </div>
        <blockquote className="text-gray-700 italic leading-relaxed">
          "{quote.length > 120 ? `${quote.substring(0, 120)}...` : quote}"
        </blockquote>
      </CardContent>
    </Card>
  );
}