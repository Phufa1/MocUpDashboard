"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MonthlyData {
  month: string
  sales: number
  marketing: number
  hr: number
  it: number
}

interface MonthlyTrendChartProps {
  data: MonthlyData[]
}

export function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  const departments = [
    { key: 'sales', name: 'การขาย', color: 'bg-blue-500' },
    { key: 'marketing', name: 'การตลาด', color: 'bg-green-500' },
    { key: 'hr', name: 'HR', color: 'bg-purple-500' },
    { key: 'it', name: 'IT', color: 'bg-orange-500' }
  ]

  const maxValue = Math.max(...data.flatMap(d => [d.sales, d.marketing, d.hr, d.it]))

  return (
    <Card>
      <CardHeader>
        <CardTitle>แนวโน้มผลงานรายเดือน</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Legend */}
          <div className="flex flex-wrap gap-4">
            {departments.map((dept) => (
              <div key={dept.key} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${dept.color}`} />
                <span className="text-sm">{dept.name}</span>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="space-y-4">
            {data.map((monthData, index) => (
              <div key={index} className="space-y-2">
                <div className="text-sm font-medium">{monthData.month}</div>
                <div className="grid grid-cols-4 gap-2">
                  {departments.map((dept) => {
                    const value = monthData[dept.key as keyof MonthlyData] as number
                    const height = (value / maxValue) * 100
                    return (
                      <div key={dept.key} className="space-y-1">
                        <div className="h-20 bg-gray-100 rounded relative overflow-hidden">
                          <div 
                            className={`absolute bottom-0 w-full ${dept.color} transition-all duration-500 rounded`}
                            style={{ height: `${height}%` }}
                          />
                        </div>
                        <div className="text-xs text-center text-muted-foreground">
                          {(value / 1000000).toFixed(1)}M
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
