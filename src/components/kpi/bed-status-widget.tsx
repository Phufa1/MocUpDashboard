"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { WardBedSummary } from "@/lib/employee-data"
import { Bed, Users, AlertCircle, Wrench } from "lucide-react"

interface BedStatusWidgetProps {
  wardData: WardBedSummary[]
}

export function BedStatusWidget({ wardData }: BedStatusWidgetProps) {
  const totalBeds = wardData.reduce((sum, ward) => sum + ward.totalBeds, 0)
  const totalAvailable = wardData.reduce((sum, ward) => sum + ward.availableBeds, 0)
  const totalOccupied = wardData.reduce((sum, ward) => sum + ward.occupiedBeds, 0)
  const totalCleaning = wardData.reduce((sum, ward) => sum + ward.cleaningBeds, 0)
  const totalMaintenance = wardData.reduce((sum, ward) => sum + ward.maintenanceBeds, 0)
  const overallOccupancy = (totalOccupied / totalBeds) * 100

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'text-green-600 bg-green-100'
      case 'occupied': return 'text-red-600 bg-red-100'
      case 'cleaning': return 'text-yellow-600 bg-yellow-100'
      case 'maintenance': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">เตียงว่าง</p>
                <p className="text-2xl font-bold text-green-600">{totalAvailable}</p>
              </div>
              <div className={`p-2 rounded-full ${getStatusColor('available')}`}>
                <Bed className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">เตียงไม่ว่าง</p>
                <p className="text-2xl font-bold text-red-600">{totalOccupied}</p>
              </div>
              <div className={`p-2 rounded-full ${getStatusColor('occupied')}`}>
                <Users className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ทำความสะอาด</p>
                <p className="text-2xl font-bold text-yellow-600">{totalCleaning}</p>
              </div>
              <div className={`p-2 rounded-full ${getStatusColor('cleaning')}`}>
                <AlertCircle className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ซ่อมแซม</p>
                <p className="text-2xl font-bold text-gray-600">{totalMaintenance}</p>
              </div>
              <div className={`p-2 rounded-full ${getStatusColor('maintenance')}`}>
                <Wrench className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ward Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">สถานะเตียงแยกตามแผนก</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {wardData.map((ward) => (
              <div key={ward.ward} className="space-y-2 p-3 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{ward.ward}</p>
                    <p className="text-sm text-gray-600">
                      เตียงว่าง: {ward.availableBeds}/{ward.totalBeds} เตียง
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{ward.occupancyRate.toFixed(1)}%</p>
                    <p className="text-xs text-gray-500">อัตราการใช้งาน</p>
                  </div>
                </div>
                <Progress value={ward.occupancyRate} className="h-2" />
                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>ว่าง: {ward.availableBeds}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span>ไม่ว่าง: {ward.occupiedBeds}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    <span>ทำความสะอาด: {ward.cleaningBeds}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full" />
                    <span>ซ่อมแซม: {ward.maintenanceBeds}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
