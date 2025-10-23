"use client";

import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

export interface OccupancyData {
  label: string;
  percentage: number;
}

export interface OccupancyRateProps {
  data?: OccupancyData[];
}

export default function OccupancyRate({
  data = [
    { label: "Current Month", percentage: 87 },
    { label: "Last Month", percentage: 92 },
    { label: "Year Average", percentage: 78 },
  ],
}: OccupancyRateProps) {
  return (
    <Card className="p-6 bg-white">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Occupancy Rate</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">{item.label}</span>
              <span className="text-sm font-semibold text-gray-900">{item.percentage}%</span>
            </div>
            <Progress value={item.percentage} className="h-2" />
          </div>
        ))}
      </div>
    </Card>
  );
}
