"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Calendar,
  Download,
  Eye,
  Users,
  MapPin,
  BookOpen,
  Sparkles,
  CheckCircle,
  AlertTriangle,
  Loader2,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

interface ScheduleEntry {
  id: string
  day: string
  time: string
  subject: string
  teacher: string
  class: string
  room: string
  duration: number
}

interface GenerationResult {
  success: boolean
  conflicts: number
  coverage: number
  efficiency: number
  warnings: string[]
}

const mockSchedule: ScheduleEntry[] = [
  {
    id: "1",
    day: "Понедельник",
    time: "08:30",
    subject: "Математика",
    teacher: "Иванова М.П.",
    class: "8А",
    room: "101",
    duration: 45,
  },
  {
    id: "2",
    day: "Понедельник",
    time: "09:25",
    subject: "Русский язык",
    teacher: "Сидорова Е.А.",
    class: "8А",
    room: "102",
    duration: 45,
  },
  {
    id: "3",
    day: "Понедельник",
    time: "10:30",
    subject: "Физика",
    teacher: "Петров А.И.",
    class: "8А",
    room: "201",
    duration: 45,
  },
  {
    id: "4",
    day: "Понедельник",
    time: "11:25",
    subject: "История",
    teacher: "Козлов Д.С.",
    class: "8А",
    room: "103",
    duration: 45,
  },
  {
    id: "5",
    day: "Понедельник",
    time: "12:30",
    subject: "География",
    teacher: "Смирнова О.В.",
    class: "8А",
    room: "104",
    duration: 45,
  },
  {
    id: "6",
    day: "Вторник",
    time: "08:30",
    subject: "Математика",
    teacher: "Иванова М.П.",
    class: "9Б",
    room: "101",
    duration: 45,
  },
  {
    id: "7",
    day: "Вторник",
    time: "09:25",
    subject: "Физика",
    teacher: "Петров А.И.",
    class: "9Б",
    room: "201",
    duration: 45,
  },
  {
    id: "8",
    day: "Вторник",
    time: "10:30",
    subject: "Химия",
    teacher: "Козлова Л.И.",
    class: "9Б",
    room: "102",
    duration: 45,
  },
]

const timeSlots = ["08:30", "09:25", "10:30", "11:25", "12:30", "13:25", "14:20", "15:15"]

const weekDays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"]

const classes = ["8А", "8Б", "9А", "9Б", "10А", "10Б", "11А"]
const teachers = ["Иванова М.П.", "Петров А.И.", "Сидорова Е.А.", "Козлов Д.С.", "Смирнова О.В."]
const rooms = ["101", "102", "103", "104", "201", "202", "301", "Спортзал"]

export default function SchedulePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [schedule, setSchedule] = useState<ScheduleEntry[]>(mockSchedule)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationResult, setGenerationResult] = useState<GenerationResult | null>(null)
  const [viewMode, setViewMode] = useState<"table" | "calendar">("table")
  const [selectedView, setSelectedView] = useState<"class" | "teacher" | "room">("class")
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated")
    if (!auth) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const handleGenerateSchedule = async () => {
    setIsGenerating(true)
    setGenerationResult(null)

    // Simulate AI schedule generation
    setTimeout(() => {
      const result: GenerationResult = {
        success: true,
        conflicts: Math.floor(Math.random() * 5),
        coverage: 95 + Math.floor(Math.random() * 5),
        efficiency: 88 + Math.floor(Math.random() * 10),
        warnings: [
          "Учитель математики превышает рекомендуемую нагрузку на 2 часа",
          "Кабинет химии недоступен во вторник с 10:30",
        ],
      }

      setGenerationResult(result)
      setIsGenerating(false)

      toast({
        title: "Расписание сгенерировано",
        description: `Покрытие: ${result.coverage}%, Эффективность: ${result.efficiency}%`,
      })
    }, 3000)
  }

  const getFilteredSchedule = () => {
    if (selectedFilter === "all") return schedule

    return schedule.filter((entry) => {
      switch (selectedView) {
        case "class":
          return entry.class === selectedFilter
        case "teacher":
          return entry.teacher === selectedFilter
        case "room":
          return entry.room === selectedFilter
        default:
          return true
      }
    })
  }

  const getFilterOptions = () => {
    switch (selectedView) {
      case "class":
        return classes
      case "teacher":
        return teachers
      case "room":
        return rooms
      default:
        return []
    }
  }

  const getScheduleByDay = (day: string) => {
    return getFilteredSchedule()
      .filter((entry) => entry.day === day)
      .sort((a, b) => a.time.localeCompare(b.time))
  }

  const getScheduleGrid = () => {
    const grid: { [key: string]: { [key: string]: ScheduleEntry | null } } = {}

    timeSlots.forEach((time) => {
      grid[time] = {}
      weekDays.forEach((day) => {
        grid[time][day] = null
      })
    })

    getFilteredSchedule().forEach((entry) => {
      if (grid[entry.time]) {
        grid[entry.time][entry.day] = entry
      }
    })

    return grid
  }

  if (!isAuthenticated) {
    return <div>Загрузка...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Генератор расписаний</h1>
              <p className="text-muted-foreground">Создавайте оптимальные расписания с помощью ИИ</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Экспорт
              </Button>
              <Button
                onClick={handleGenerateSchedule}
                disabled={isGenerating}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4 mr-2" />
                )}
                {isGenerating ? "Генерация..." : "Составить расписание"}
              </Button>
            </div>
          </div>

          {/* Generation Status */}
          {isGenerating && (
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100">
                      ИИ составляет оптимальное расписание...
                    </h3>
                    <p className="text-sm text-blue-700 dark:text-blue-200">
                      Анализируем ограничения, распределяем нагрузку и оптимизируем использование кабинетов
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Generation Result */}
          {generationResult && (
            <Card className="border-green-200 bg-green-50 dark:bg-green-900/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-900 dark:text-green-100">
                  <CheckCircle className="h-5 w-5" />
                  Расписание успешно сгенерировано
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{generationResult.coverage}%</div>
                    <div className="text-sm text-green-700 dark:text-green-200">Покрытие предметов</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{generationResult.efficiency}%</div>
                    <div className="text-sm text-green-700 dark:text-green-200">Эффективность</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{generationResult.conflicts}</div>
                    <div className="text-sm text-green-700 dark:text-green-200">Конфликтов</div>
                  </div>
                </div>

                {generationResult.warnings.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2 text-orange-800 dark:text-orange-200">
                      <AlertTriangle className="h-4 w-4" />
                      Предупреждения:
                    </h4>
                    <ul className="space-y-1">
                      {generationResult.warnings.map((warning, index) => (
                        <li key={index} className="text-sm text-orange-700 dark:text-orange-300">
                          • {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Просмотр расписания
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "table" ? "default" : "outline"}
                    onClick={() => setViewMode("table")}
                    size="sm"
                  >
                    Таблица
                  </Button>
                  <Button
                    variant={viewMode === "calendar" ? "default" : "outline"}
                    onClick={() => setViewMode("calendar")}
                    size="sm"
                  >
                    Календарь
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Select
                    value={selectedView}
                    onValueChange={(value: "class" | "teacher" | "room") => setSelectedView(value)}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="class">По классам</SelectItem>
                      <SelectItem value="teacher">По учителям</SelectItem>
                      <SelectItem value="room">По кабинетам</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Выберите фильтр" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Все</SelectItem>
                      {getFilterOptions().map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Display */}
          <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as "table" | "calendar")}>
            <TabsContent value="table">
              <Card>
                <CardHeader>
                  <CardTitle>Расписание в виде таблицы</CardTitle>
                  <CardDescription>
                    Просмотр расписания{" "}
                    {selectedView === "class"
                      ? "по классам"
                      : selectedView === "teacher"
                        ? "по учителям"
                        : "по кабинетам"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-20">Время</TableHead>
                          {weekDays.map((day) => (
                            <TableHead key={day} className="text-center min-w-32">
                              {day}
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {timeSlots.map((time) => {
                          const scheduleGrid = getScheduleGrid()
                          return (
                            <TableRow key={time}>
                              <TableCell className="font-medium">{time}</TableCell>
                              {weekDays.map((day) => {
                                const entry = scheduleGrid[time][day]
                                return (
                                  <TableCell key={day} className="p-2">
                                    {entry ? (
                                      <div className="space-y-1">
                                        <div className="font-medium text-sm">{entry.subject}</div>
                                        <div className="text-xs text-muted-foreground">
                                          {selectedView !== "class" && (
                                            <div className="flex items-center gap-1">
                                              <Users className="h-3 w-3" />
                                              {entry.class}
                                            </div>
                                          )}
                                          {selectedView !== "teacher" && (
                                            <div className="flex items-center gap-1">
                                              <BookOpen className="h-3 w-3" />
                                              {entry.teacher}
                                            </div>
                                          )}
                                          {selectedView !== "room" && (
                                            <div className="flex items-center gap-1">
                                              <MapPin className="h-3 w-3" />
                                              {entry.room}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="text-xs text-muted-foreground text-center">—</div>
                                    )}
                                  </TableCell>
                                )
                              })}
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="calendar">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {weekDays.map((day) => {
                  const daySchedule = getScheduleByDay(day)
                  return (
                    <Card key={day}>
                      <CardHeader>
                        <CardTitle className="text-lg">{day}</CardTitle>
                        <CardDescription>{daySchedule.length} занятий</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {daySchedule.length > 0 ? (
                          daySchedule.map((entry) => (
                            <div key={entry.id} className="p-3 border rounded-lg space-y-2">
                              <div className="flex items-center justify-between">
                                <Badge variant="outline" className="text-xs">
                                  {entry.time}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {entry.duration} мин
                                </Badge>
                              </div>
                              <div className="font-medium">{entry.subject}</div>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                {selectedView !== "class" && (
                                  <div className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    {entry.class}
                                  </div>
                                )}
                                {selectedView !== "teacher" && (
                                  <div className="flex items-center gap-1">
                                    <BookOpen className="h-3 w-3" />
                                    {entry.teacher}
                                  </div>
                                )}
                                {selectedView !== "room" && (
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    Кабинет {entry.room}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <Calendar className="h-8 w-8 mx-auto mb-2" />
                            <p className="text-sm">Нет занятий</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
