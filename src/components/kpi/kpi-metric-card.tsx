"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { KPIMetric } from "@/lib/employee-data"
import { cn } from "@/lib/utils"

interface KPIMetricCardProps {
  metric: KPIMetric
}

export function KPIMetricCard({ metric }: KPIMetricCardProps) {
  const progressPercentage = Math.min((metric.value / metric.target) * 100, 100)
  const isOverTarget = metric.value > metric.target
  
  const getTrendIcon = () => {
    switch (metric.trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-gray-500" />
    }
  }

  const getTrendColor = () => {
    switch (metric.trend) {
      case 'up':
        return 'text-green-500'
      case 'down':
        return 'text-red-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {metric.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">
              {metric.value.toLocaleString('th-TH')}
              <span className="text-sm font-normal text-muted-foreground ml-1">
                {metric.unit}
              </span>
            </div>
            <div className={cn("flex items-center space-x-1", getTrendColor())}>
              {getTrendIcon()}
              <span className="text-sm font-medium">
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">เป้าหมาย</span>
              <span>{metric.target.toLocaleString('th-TH')} {metric.unit}</span>
            </div>
            <Progress 
              value={progressPercentage} 
              className={cn(
                "h-2",
                isOverTarget && "bg-green-100"
              )}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span className={cn(
                "font-medium",
                isOverTarget ? "text-green-600" : "text-primary"
              )}>
                {progressPercentage.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
