"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RotateCcw, Save, Link, Redo } from "lucide-react"
import { useState } from 'react';

interface WidgetItem {
  id: string
  label: string
  checked: boolean
}

interface WidgetToggleProps {
  widgets: WidgetItem[]
  onToggle: (id: string) => void
}

export function WidgetToggle({ widgets, onToggle }: WidgetToggleProps) {
  const [localWidgets, setLocalWidgets] = useState(widgets);

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-gray-800">🎛️ จัดการแดชบอร์ด</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {widgets.map((widget) => (
          <div key={widget.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Checkbox
              id={widget.id}
              checked={widget.checked}
              onCheckedChange={() => onToggle(widget.id)}
              className="w-5 h-5"
            />
            <label
              htmlFor={widget.id}
              className="text-sm font-medium leading-relaxed cursor-pointer flex-1 select-none"
            >
              {widget.label}
            </label>
          </div>
        ))}
        
        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>เลือก: {widgets.filter(w => w.checked).length}/{widgets.length}</span>
            <button 
              onClick={() => widgets.forEach(w => onToggle(w.id))}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              เลือกทั้งหมด
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
