// Healthcare Employee KPI and Bed Management data types

export interface Employee {
  id: string;
  name: string;
  department: string;
  position: string;
  shift: 'เช้า' | 'บ่าย' | 'ดึก';
  avatar?: string;
}

export interface KPIMetric {
  name: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: number; // percentage change
}

export interface EmployeeKPI {
  employee: Employee;
  metrics: KPIMetric[];
  overallScore: number;
  lastUpdated: Date;
}

export interface DepartmentKPI {
  department: string;
  averageScore: number;
  employeeCount: number;
  topPerformers: Employee[];
}

export interface BedInfo {
  id: string;
  roomNumber: string;
  ward: string;
  status: 'ว่าง' | 'ไม่ว่าง' | 'ทำความสะอาด' | 'ซ่อมแซม';
  patientName?: string;
  admissionDate?: Date;
  bedType: 'ทั่วไป' | 'ICU' | 'CCU' | 'พิเศษ';
}

export interface WardBedSummary {
  ward: string;
  totalBeds: number;
  availableBeds: number;
  occupiedBeds: number;
  cleaningBeds: number;
  maintenanceBeds: number;
  occupancyRate: number;
}

// Mock data for healthcare employee KPIs
export const mockEmployees: Employee[] = [
  {
    id: "emp001",
    name: "นพ.สมชาย ใจดี",
    department: "แผนกอายุรกรรม",
    position: "แพทย์เฉพาะทาง",
    shift: "เช้า"
  },
  {
    id: "emp002", 
    name: "พยาบาลสมหญิง รักงาน",
    department: "แผนก ICU",
    position: "พยาบาลวิชาชีพ",
    shift: "บ่าย"
  },
  {
    id: "emp003",
    name: "วิชัย ขยันทำงาน",
    department: "แผนกฉุกเฉิน", 
    position: "พยาบาลประจำการ",
    shift: "ดึก"
  },
  {
    id: "emp004",
    name: "มาลี เก่งมาก",
    department: "แผนกศัลยกรรม",
    position: "พยาบาลหัวหน้าเวร",
    shift: "เช้า"
  },
  {
    id: "emp005",
    name: "ประยุทธ์ ทำดี",
    department: "แผนกกุมารเวชกรรม",
    position: "แพทย์ประจำบ้าน",
    shift: "บ่าย"
  }
];

export const mockEmployeeKPIs: EmployeeKPI[] = [
  {
    employee: mockEmployees[0],
    metrics: [
      {
        name: "จำนวนผู้ป่วยที่ดูแล",
        value: 28,
        target: 25,
        unit: "คน",
        trend: "up",
        change: 12
      },
      {
        name: "ความพึงพอใจผู้ป่วย",
        value: 4.8,
        target: 4.5,
        unit: "/5",
        trend: "up", 
        change: 6.7
      },
      {
        name: "เวลาตอบสนองเฉลี่ย",
        value: 8,
        target: 10,
        unit: "นาที",
        trend: "up",
        change: -20
      }
    ],
    overallScore: 92,
    lastUpdated: new Date()
  },
  {
    employee: mockEmployees[1],
    metrics: [
      {
        name: "การดูแลผู้ป่วย ICU",
        value: 12,
        target: 10,
        unit: "คน",
        trend: "up",
        change: 20
      },
      {
        name: "ความถูกต้องของยา",
        value: 99.5,
        target: 99,
        unit: "%",
        trend: "up",
        change: 0.5
      },
      {
        name: "เวลาทำงานล่วงเวลา",
        value: 5,
        target: 8,
        unit: "ชั่วโมง",
        trend: "up",
        change: -37.5
      }
    ],
    overallScore: 95,
    lastUpdated: new Date()
  },
  {
    employee: mockEmployees[2],
    metrics: [
      {
        name: "ผู้ป่วยฉุกเฉินที่ดูแล",
        value: 45,
        target: 40,
        unit: "คน",
        trend: "up",
        change: 12.5
      },
      {
        name: "เวลาประเมินอาการเฉลี่ย",
        value: 3,
        target: 5,
        unit: "นาที",
        trend: "up",
        change: -40
      },
      {
        name: "ความสำเร็จในการช่วยชีวิต",
        value: 98,
        target: 95,
        unit: "%",
        trend: "up",
        change: 3.2
      }
    ],
    overallScore: 94,
    lastUpdated: new Date()
  }
];

export const mockDepartmentKPIs: DepartmentKPI[] = [
  {
    department: "แผนกอายุรกรรม",
    averageScore: 92,
    employeeCount: 15,
    topPerformers: [mockEmployees[0]]
  },
  {
    department: "แผนก ICU", 
    averageScore: 95,
    employeeCount: 12,
    topPerformers: [mockEmployees[1]]
  },
  {
    department: "แผนกฉุกเฉิน",
    averageScore: 94,
    employeeCount: 18,
    topPerformers: [mockEmployees[2]]
  },
  {
    department: "แผนกศัลยกรรม",
    averageScore: 90,
    employeeCount: 20,
    topPerformers: [mockEmployees[3]]
  },
  {
    department: "แผนกกุมารเวชกรรม",
    averageScore: 88,
    employeeCount: 10,
    topPerformers: [mockEmployees[4]]
  }
];

// Bed availability data
export const mockBedData: BedInfo[] = [
  { id: "bed001", roomNumber: "101", ward: "อายุรกรรม", status: "ไม่ว่าง", patientName: "นายสมชาย", bedType: "ทั่วไป", admissionDate: new Date("2024-01-15") },
  { id: "bed002", roomNumber: "102", ward: "อายุรกรรม", status: "ว่าง", bedType: "ทั่วไป" },
  { id: "bed003", roomNumber: "201", ward: "ICU", status: "ไม่ว่าง", patientName: "นางสาวมาลี", bedType: "ICU", admissionDate: new Date("2024-01-18") },
  { id: "bed004", roomNumber: "202", ward: "ICU", status: "ทำความสะอาด", bedType: "ICU" },
  { id: "bed005", roomNumber: "301", ward: "ศัลยกรรม", status: "ว่าง", bedType: "ทั่วไป" },
  { id: "bed006", roomNumber: "302", ward: "ศัลยกรรม", status: "ไม่ว่าง", patientName: "นายวิชัย", bedType: "ทั่วไป", admissionDate: new Date("2024-01-20") },
  { id: "bed007", roomNumber: "401", ward: "กุมารเวชกรรม", status: "ว่าง", bedType: "ทั่วไป" },
  { id: "bed008", roomNumber: "501", ward: "CCU", status: "ไม่ว่าง", patientName: "นางประยุทธ์", bedType: "CCU", admissionDate: new Date("2024-01-19") },
  { id: "bed009", roomNumber: "502", ward: "CCU", status: "ซ่อมแซม", bedType: "CCU" },
  { id: "bed010", roomNumber: "601", ward: "พิเศษ", status: "ว่าง", bedType: "พิเศษ" }
];

export const mockWardSummary: WardBedSummary[] = [
  {
    ward: "อายุรกรรม",
    totalBeds: 30,
    availableBeds: 8,
    occupiedBeds: 20,
    cleaningBeds: 1,
    maintenanceBeds: 1,
    occupancyRate: 66.7
  },
  {
    ward: "ICU",
    totalBeds: 12,
    availableBeds: 2,
    occupiedBeds: 8,
    cleaningBeds: 1,
    maintenanceBeds: 1,
    occupancyRate: 83.3
  },
  {
    ward: "ศัลยกรรม",
    totalBeds: 25,
    availableBeds: 5,
    occupiedBeds: 18,
    cleaningBeds: 1,
    maintenanceBeds: 1,
    occupancyRate: 72.0
  },
  {
    ward: "กุมารเวชกรรม",
    totalBeds: 15,
    availableBeds: 6,
    occupiedBeds: 8,
    cleaningBeds: 0,
    maintenanceBeds: 1,
    occupancyRate: 53.3
  },
  {
    ward: "CCU",
    totalBeds: 8,
    availableBeds: 1,
    occupiedBeds: 5,
    cleaningBeds: 1,
    maintenanceBeds: 1,
    occupancyRate: 75.0
  },
  {
    ward: "พิเศษ",
    totalBeds: 10,
    availableBeds: 4,
    occupiedBeds: 6,
    cleaningBeds: 0,
    maintenanceBeds: 0,
    occupancyRate: 60.0
  }
];

// Monthly performance data for healthcare
export const monthlyPerformanceData = [
  { month: "ม.ค.", internal: 92, icu: 95, emergency: 94, surgery: 90, pediatric: 88, ccu: 93 },
  { month: "ก.พ.", internal: 90, icu: 96, emergency: 95, surgery: 89, pediatric: 87, ccu: 94 },
  { month: "มี.ค.", internal: 93, icu: 94, emergency: 93, surgery: 91, pediatric: 89, ccu: 92 },
  { month: "เม.ย.", internal: 91, icu: 97, emergency: 96, surgery: 88, pediatric: 90, ccu: 95 },
  { month: "พ.ค.", internal: 94, icu: 95, emergency: 94, surgery: 92, pediatric: 88, ccu: 93 },
  { month: "มิ.ย.", internal: 92, icu: 98, emergency: 97, surgery: 90, pediatric: 91, ccu: 96 }
];
