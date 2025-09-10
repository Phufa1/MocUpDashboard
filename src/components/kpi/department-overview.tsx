"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DepartmentKPI } from "@/lib/employee-data"
import { Users, TrendingUp } from "lucide-react"

interface DepartmentOverviewProps {
  departmentKPIs: DepartmentKPI[]
}

export function DepartmentOverview({ departmentKPIs }: DepartmentOverviewProps) {
  const totalEmployees = departmentKPIs.reduce((sum, dept) => sum + dept.employeeCount, 0)
  const overallAverage = departmentKPIs.reduce((sum, dept) => sum + (dept.averageScore * dept.employeeCount), 0) / totalEmployees

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {departmentKPIs.map((dept) => (
        <Card key={dept.department}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {dept.department}
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="text-2xl font-bold">{dept.averageScore}</div>
                <p className="text-xs text-muted-foreground">
                  คะแนนเฉลี่ย
                </p>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">พนักงาน</span>
                <span className="font-medium">{dept.employeeCount} คน</span>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">ผู้มีผลงานดีเด่น</p>
                {dept.topPerformers.slice(0, 2).map((emp, index) => (
                  <div key={emp.id} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-xs">{emp.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
