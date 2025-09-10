"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmployeeKPI } from "@/lib/employee-data"

interface EmployeePerformanceChartProps {
  employeeKPIs: EmployeeKPI[]
}

export function EmployeePerformanceChart({ employeeKPIs }: EmployeePerformanceChartProps) {
  const maxScore = Math.max(...employeeKPIs.map(kpi => kpi.overallScore))
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>คะแนนประสิทธิภาพพนักงาน</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {employeeKPIs.map((empKPI) => {
            const barWidth = (empKPI.overallScore / maxScore) * 100
            const getScoreColor = (score: number) => {
              if (score >= 90) return "bg-green-500"
              if (score >= 80) return "bg-blue-500" 
              if (score >= 70) return "bg-yellow-500"
              return "bg-red-500"
            }
            
            return (
              <div key={empKPI.employee.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{empKPI.employee.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {empKPI.employee.department} • {empKPI.employee.position}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{empKPI.overallScore}</p>
                    <p className="text-xs text-muted-foreground">คะแนน</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${getScoreColor(empKPI.overallScore)}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
