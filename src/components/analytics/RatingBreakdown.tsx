"use client";

import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

export interface RatingCategory {
  category: string;
  score: number;
}

export interface RatingBreakdownProps {
  ratings?: RatingCategory[];
}

export default function RatingBreakdown({
  ratings = [
    { category: "Cleanliness", score: 4.9 },
    { category: "Communication", score: 5.0 },
    { category: "Check-in", score: 4.8 },
    { category: "Accuracy", score: 4.9 },
    { category: "Location", score: 4.7 },
    { category: "Value", score: 4.6 },
  ],
}: RatingBreakdownProps) {
  return (
    <Card className="p-6 bg-white">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Rating Breakdown</h3>
      <div className="space-y-4">
        {ratings.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{item.category}</span>
              <span className="text-sm font-semibold text-gray-900">{item.score}/5.0</span>
            </div>
            <Progress value={item.score * 20} className="h-2" />
          </div>
        ))}
      </div>
    </Card>
  );
}
