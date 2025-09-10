"use client"

import { useState } from "react"
import { DonutChart } from "@/components/kpi/donut-chart"
import { LineChart } from "@/components/kpi/line-chart"
import { WidgetToggle } from "@/components/kpi/widget-toggle"
import { BedStatusWidget } from "@/components/kpi/bed-status-widget"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  mockEmployeeKPIs, 
  mockDepartmentKPIs, 
  mockWardSummary,
  monthlyPerformanceData 
} from "@/lib/employee-data"
import { RefreshCw, Bed, Users, Activity, Stethoscope } from "lucide-react"

function DashboardPage() {
  const [widgets, setWidgets] = useState([
    { id: "total-staff", label: "👥 จำนวนพนักงาน", checked: true },
    { id: "available-beds", label: "🛏️ เตียงว่าง", checked: true },
    { id: "department-performance", label: "📊 ผลงานแผนก", checked: true },
    { id: "bed-occupancy", label: "📈 อัตราใช้เตียง", checked: true },
    { id: "staff-kpi", label: "⭐ KPI พนักงาน", checked: true },
    { id: "monthly-trends", label: "📅 แนวโน้มรายเดือน", checked: true },
    { id: "ward-status", label: "🏥 สถานะแผนก", checked: true },
    { id: "bed-management", label: "🔧 จัดการเตียง", checked: true }
  ])

  const handleWidgetToggle = (id: string) => {
    setWidgets(prev => prev.map(widget => 
      widget.id === id ? { ...widget, checked: !widget.checked } : widget
    ))
  }

  // Healthcare data for charts
  const departmentData = [
    { name: "อายุรกรรม", value: 15, color: "#8b5cf6" },
    { name: "ICU", value: 12, color: "#06b6d4" },
    { name: "ฉุกเฉิน", value: 18, color: "#f59e0b" },
    { name: "ศัลยกรรม", value: 20, color: "#10b981" },
    { name: "กุมารเวชกรรม", value: 10, color: "#ef4444" },
    { name: "CCU", value: 8, color: "#6366f1" }
  ]

  const bedStatusData = [
    { name: "ว่าง", value: 26, color: "#10b981" },
    { name: "ไม่ว่าง", value: 65, color: "#ef4444" },
    { name: "ทำความสะอาด", value: 4, color: "#f59e0b" },
    { name: "ซ่อมแซม", value: 5, color: "#6b7280" }
  ]

  const monthlyKPIData = [
    { label: "ม.ค.", value: 92 },
    { label: "ก.พ.", value: 90 },
    { label: "มี.ค.", value: 93 },
    { label: "เม.ย.", value: 91 },
    { label: "พ.ค.", value: 94 },
    { label: "มิ.ย.", value: 92 }
  ]


  // Calculate totals
  const totalStaff = mockDepartmentKPIs.reduce((sum, dept) => sum + dept.employeeCount, 0)
  const totalBeds = mockWardSummary.reduce((sum, ward) => sum + ward.totalBeds, 0)
  const availableBeds = mockWardSummary.reduce((sum, ward) => sum + ward.availableBeds, 0)
  const occupiedBeds = mockWardSummary.reduce((sum, ward) => sum + ward.occupiedBeds, 0)
  const avgKPI = mockDepartmentKPIs.reduce((sum, dept) => sum + dept.averageScore, 0) / mockDepartmentKPIs.length

  return (
    <div className="p-4 space-y-4 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <button className="flex items-center space-x-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
          <RefreshCw className="h-4 w-4" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Left Sidebar - Widget Toggle */}
        <div className="col-span-2">
          <WidgetToggle widgets={widgets} onToggle={handleWidgetToggle} />
        </div>

        {/* Main Content */}
        <div className="col-span-10 grid grid-cols-4 gap-4">
          {/* Top Stats Row */}
          {widgets.find(w => w.id === "total-staff")?.checked && (
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">👥 พนักงานทั้งหมด</p>
                    <p className="text-3xl font-bold text-gray-800">{totalStaff}</p>
                    <p className="text-sm text-blue-600 font-medium">คน</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {widgets.find(w => w.id === "available-beds")?.checked && (
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">🛏️ เตียงว่าง</p>
                    <p className="text-3xl font-bold text-green-600">{availableBeds}</p>
                    <p className="text-sm text-green-600 font-medium">จาก {totalBeds} เตียง</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Bed className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">⭐ KPI เฉลี่ย</p>
                  <p className="text-3xl font-bold text-blue-600">{avgKPI.toFixed(1)}</p>
                  <p className="text-sm text-blue-600 font-medium">คะแนน</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">🏥 เตียงไม่ว่าง</p>
                  <p className="text-3xl font-bold text-red-600">{occupiedBeds}</p>
                  <p className="text-sm text-red-600 font-medium">ผู้ป่วย</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Stethoscope className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Charts Row */}
          {widgets.find(w => w.id === "department-performance")?.checked && (
            <div className="col-span-2">
              <DonutChart 
                data={departmentData}
                title="ผลงานแยกตามแผนก"
                centerLabel="แผนก"
              />
            </div>
          )}

          {widgets.find(w => w.id === "bed-occupancy")?.checked && (
            <div className="col-span-2">
              <DonutChart 
                data={bedStatusData}
                title="สถานะการใช้เตียง"
                centerLabel="เตียง"
              />
            </div>
          )}

          {widgets.find(w => w.id === "monthly-trends")?.checked && (
            <div className="col-span-2">
              <LineChart 
                data={monthlyKPIData}
                title="แนวโน้มรายเดือน"
              />
            </div>
          )}

          {widgets.find(w => w.id === "bed-management")?.checked && (
            <div className="col-span-2">
              <BedStatusWidget wardData={mockWardSummary} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
