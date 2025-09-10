"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DonutChartData {
  name: string
  value: number
  color: string
}

interface DonutChartProps {
  data: DonutChartData[]
  title: string
  centerValue?: string
  centerLabel?: string
  size?: number
}

export function DonutChart({ data, title, centerValue, centerLabel, size = 200 }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  
  let cumulativePercentage = 0
  const segments = data.map((item) => {
    const percentage = (item.value / total) * 100
    const startAngle = cumulativePercentage * 3.6 // Convert to degrees
    cumulativePercentage += percentage
    const endAngle = cumulativePercentage * 3.6
    
    const radius = size / 2 - 20
    const innerRadius = radius - 30
    
    const startAngleRad = (startAngle - 90) * (Math.PI / 180)
    const endAngleRad = (endAngle - 90) * (Math.PI / 180)
    
    const x1 = size / 2 + radius * Math.cos(startAngleRad)
    const y1 = size / 2 + radius * Math.sin(startAngleRad)
    const x2 = size / 2 + radius * Math.cos(endAngleRad)
    const y2 = size / 2 + radius * Math.sin(endAngleRad)
    
    const x3 = size / 2 + innerRadius * Math.cos(endAngleRad)
    const y3 = size / 2 + innerRadius * Math.sin(endAngleRad)
    const x4 = size / 2 + innerRadius * Math.cos(startAngleRad)
    const y4 = size / 2 + innerRadius * Math.sin(startAngleRad)
    
    const largeArc = percentage > 50 ? 1 : 0
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ')
    
    return {
      ...item,
      percentage,
      path: pathData
    }
  })

  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg width={size} height={size} className="transform -rotate-90">
              {segments.map((segment, index) => (
                <path
                  key={index}
                  d={segment.path}
                  fill={segment.color}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">{total}</div>
                <div className="text-xs text-gray-500">{centerLabel}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
