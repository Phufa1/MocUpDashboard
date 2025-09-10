"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LineChartData {
  label: string
  value: number
}

interface LineChartProps {
  data: LineChartData[]
  title: string
  color?: string
  height?: number
}

export function LineChart({ data, title, color = "#3b82f6", height = 200 }: LineChartProps) {
  const maxValue = Math.max(...data.map(d => d.value))
  const minValue = Math.min(...data.map(d => d.value))
  const range = maxValue - minValue || 1
  
  const width = 400
  const padding = 40
  const chartWidth = width - padding * 2
  const chartHeight = height - padding * 2
  
  const points = data.map((item, index) => {
    const x = padding + (index / (data.length - 1)) * chartWidth
    const y = padding + ((maxValue - item.value) / range) * chartHeight
    return { x, y, value: item.value, label: item.label }
  })
  
  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ')
  
  // Grid lines
  const gridLines = []
  for (let i = 0; i <= 4; i++) {
    const y = padding + (i / 4) * chartHeight
    const value = maxValue - (i / 4) * range
    gridLines.push({ y, value })
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <svg width={width} height={height} className="overflow-visible">
            {/* Grid lines */}
            {gridLines.map((line, index) => (
              <g key={index}>
                <line
                  x1={padding}
                  y1={line.y}
                  x2={width - padding}
                  y2={line.y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
                <text
                  x={padding - 10}
                  y={line.y + 4}
                  fontSize="10"
                  fill="#6b7280"
                  textAnchor="end"
                >
                  {Math.round(line.value)}
                </text>
              </g>
            ))}
            
            {/* Line */}
            <path
              d={pathData}
              fill="none"
              stroke={color}
              strokeWidth="2"
              className="drop-shadow-sm"
            />
            
            {/* Points */}
            {points.map((point, index) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="4"
                fill={color}
              />
            ))}
            
            {/* X-axis labels */}
            {points.map((point, index) => (
              <text
                key={index}
                x={point.x}
                y={height - 10}
                fontSize="10"
                fill="#6b7280"
                textAnchor="middle"
              >
                {point.label}
              </text>
            ))}
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}
