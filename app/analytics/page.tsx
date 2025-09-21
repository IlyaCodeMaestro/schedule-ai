"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  MapPin,
  BookOpen,
  Download,
  Brain,
  AlertTriangle,
  CheckCircle,
  Target,
  Zap,
  Crown,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

const teacherWorkloadData = [
  { name: "Иванова М.П.", hours: 24, maxHours: 24, subject: "Математика" },
  { name: "Петров А.И.", hours: 22, maxHours: 20, subject: "Физика" },
  { name: "Сидорова Е.А.", hours: 20, maxHours: 22, subject: "Русский язык" },
  { name: "Козлов Д.С.", hours: 18, maxHours: 18, subject: "История" },
  { name: "Смирнова О.В.", hours: 16, maxHours: 20, subject: "География" },
  { name: "Николаев В.А.", hours: 15, maxHours: 18, subject: "Физкультура" },
]

const roomUtilizationData = [
  { name: "Учебные классы", value: 85, count: 12 },
  { name: "Лаборатории", value: 70, count: 4 },
  { name: "Компьютерные классы", value: 90, count: 2 },
  { name: "Спортзал", value: 95, count: 1 },
  { name: "Специальные кабинеты", value: 60, count: 3 },
]

const scheduleEfficiencyData = [
  { week: "Неделя 1", efficiency: 88, conflicts: 3, coverage: 95 },
  { week: "Неделя 2", efficiency: 92, conflicts: 1, coverage: 98 },
  { week: "Неделя 3", efficiency: 85, conflicts: 5, coverage: 93 },
  { week: "Неделя 4", efficiency: 94, conflicts: 0, coverage: 100 },
  { week: "Неделя 5", efficiency: 90, conflicts: 2, coverage: 97 },
  { week: "Неделя 6", efficiency: 96, conflicts: 1, coverage: 99 },
]

const subjectDistributionData = [
  { subject: "Математика", hours: 120, percentage: 18 },
  { subject: "Русский язык", hours: 100, percentage: 15 },
  { subject: "Физика", hours: 80, percentage: 12 },
  { subject: "История", hours: 70, percentage: 10 },
  { subject: "География", hours: 60, percentage: 9 },
  { subject: "Биология", hours: 55, percentage: 8 },
  { subject: "Английский язык", hours: 90, percentage: 13 },
  { subject: "Физкультура", hours: 75, percentage: 11 },
  { subject: "Прочие", hours: 25, percentage: 4 },
]

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#84cc16", "#f97316", "#6366f1"]

const aiRecommendations = [
  {
    id: 1,
    type: "optimization",
    priority: "high",
    title: "Оптимизация нагрузки учителя физики",
    description:
      "Петров А.И. превышает рекомендуемую нагрузку на 2 часа. Рекомендуется перераспределить 2 урока физики на другого преподавателя.",
    impact: "Снижение переработки на 10%, улучшение качества преподавания",
    action: "Перераспределить нагрузку",
  },
  {
    id: 2,
    type: "efficiency",
    priority: "medium",
    title: "Улучшение использования кабинетов",
    description:
      "Специальные кабинеты используются только на 60%. Можно увеличить эффективность, перенеся часть занятий из обычных классов.",
    impact: "Увеличение использования на 15%, экономия ресурсов",
    action: "Оптимизировать расписание",
  },
  {
    id: 3,
    type: "quality",
    priority: "low",
    title: "Балансировка расписания по дням",
    description:
      "В понедельник и пятницу нагрузка на учеников выше среднего. Рекомендуется более равномерное распределение предметов.",
    impact: "Улучшение успеваемости на 5%, снижение утомляемости",
    action: "Перебалансировать дни",
  },
  {
    id: 4,
    type: "resource",
    priority: "medium",
    title: "Оптимизация использования лабораторий",
    description:
      "Физическая лаборатория простаивает 30% времени, в то время как есть очередь на химическую лабораторию.",
    impact: "Увеличение пропускной способности на 20%",
    action: "Перераспределить занятия",
  },
]

const forecastingData = [
  {
    name: "Иванова М.П.",
    currentLoad: 24,
    predictedLoad: 28,
    riskLevel: "high",
    subject: "Математика",
    recommendations: ["Перераспределить 4 часа", "Добавить ассистента", "Сократить внеклассную работу"],
  },
  {
    name: "Петров А.И.",
    currentLoad: 22,
    predictedLoad: 25,
    riskLevel: "medium",
    subject: "Физика",
    recommendations: ["Оптимизировать лабораторные работы", "Использовать цифровые инструменты"],
  },
  {
    name: "Сидорова Е.А.",
    currentLoad: 20,
    predictedLoad: 18,
    riskLevel: "low",
    subject: "Русский язык",
    recommendations: ["Стабильная нагрузка", "Возможно увеличение на 2 часа"],
  },
]

const studentOverloadData = [
  {
    group: "10А",
    currentHours: 32,
    predictedHours: 36,
    riskLevel: "high",
    subjects: ["Математика", "Физика", "Химия"],
    recommendations: ["Перенести 2 урока", "Добавить перерыв между сложными предметами"],
  },
  {
    group: "9Б",
    currentHours: 30,
    predictedHours: 33,
    riskLevel: "medium",
    subjects: ["История", "Литература"],
    recommendations: ["Оптимизировать домашние задания", "Синхронизировать проекты"],
  },
]

export default function AnalyticsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedMetric, setSelectedMetric] = useState("efficiency")
  const [showForecasting, setShowForecasting] = useState(false)
  const [forecastingLoading, setForecastingLoading] = useState(false)
  const [forecastingResults, setForecastingResults] = useState<any>(null)
  const router = useRouter()
  const { toast } = useToast()
  const { t } = useLanguage()

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated")
    if (!auth) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const handleExportReport = () => {
    toast({
      title: "Отчет экспортирован",
      description: "Аналитический отчет сохранен в формате PDF",
    })
  }

  const runAIForecasting = async () => {
    setForecastingLoading(true)
    setShowForecasting(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    setForecastingResults({
      teachers: forecastingData,
      students: studentOverloadData,
      overallRisk: "medium",
      confidence: 94,
    })

    setForecastingLoading(false)

    toast({
      title: "ИИ-прогнозирование завершено",
      description: "Обнаружены потенциальные риски перегрузки",
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "low":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Высокий"
      case "medium":
        return "Средний"
      case "low":
        return "Низкий"
      default:
        return priority
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "optimization":
        return <Target className="h-4 w-4" />
      case "efficiency":
        return <Zap className="h-4 w-4" />
      case "quality":
        return <CheckCircle className="h-4 w-4" />
      case "resource":
        return <MapPin className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200"
      case "medium":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getRiskLabel = (risk: string) => {
    switch (risk) {
      case "high":
        return "Высокий риск"
      case "medium":
        return "Средний риск"
      case "low":
        return "Низкий риск"
      default:
        return risk
    }
  }

  if (!isAuthenticated) {
    return <div>{t("loading")}</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-balance">{t("analyticsTitle")}</h1>
                <p className="text-muted-foreground">{t("analyticsSubtitle")}</p>
              </div>
              <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white">{t("pro")}</Badge>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={runAIForecasting}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                disabled={forecastingLoading}
              >
                <Brain className="h-4 w-4 mr-2" />
                {forecastingLoading ? t("analyzing") : t("aiForecasting")}
              </Button>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">{t("week")}</SelectItem>
                  <SelectItem value="month">{t("month")}</SelectItem>
                  <SelectItem value="quarter">{t("quarter")}</SelectItem>
                  <SelectItem value="year">{t("year")}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleExportReport}>
                <Download className="h-4 w-4 mr-2" />
                {t("exportReport")}
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300">{t("efficiency")}</p>
                    <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">92%</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">+4% за месяц</p>
                  </div>
                  <div className="p-3 bg-blue-200 dark:bg-blue-800 rounded-xl">
                    <TrendingUp className="h-6 w-6 text-blue-700 dark:text-blue-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-300">{t("coverage")}</p>
                    <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">98%</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">+2% за месяц</p>
                  </div>
                  <div className="p-3 bg-purple-200 dark:bg-purple-800 rounded-xl">
                    <BookOpen className="h-6 w-6 text-purple-700 dark:text-purple-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">{t("roomUtilization")}</p>
                    <p className="text-3xl font-bold text-green-900 dark:text-green-100">84%</p>
                    <p className="text-xs text-green-600 dark:text-green-400">+7% за месяц</p>
                  </div>
                  <div className="p-3 bg-green-200 dark:bg-green-800 rounded-xl">
                    <MapPin className="h-6 w-6 text-green-700 dark:text-green-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-700 dark:text-orange-300">{t("conflicts")}</p>
                    <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">1</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">-3 за месяц</p>
                  </div>
                  <div className="p-3 bg-orange-200 dark:bg-orange-800 rounded-xl">
                    <AlertTriangle className="h-6 w-6 text-orange-700 dark:text-orange-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Forecasting Results Section */}
          {showForecasting && (
            <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  ИИ-прогнозирование перегрузки преподавателей и студентов
                  <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">PREMIUM</Badge>
                </CardTitle>
                <CardDescription>
                  Анализ потенциальных рисков перегрузки на основе текущих трендов и планируемых изменений
                </CardDescription>
              </CardHeader>
              <CardContent>
                {forecastingLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-4">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Brain className="h-6 w-6 text-purple-600 animate-pulse" />
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <p className="text-lg font-semibold">ИИ анализирует данные...</p>
                      <p className="text-sm text-muted-foreground">
                        Обрабатываю расписания, нагрузку преподавателей и успеваемость студентов
                      </p>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  forecastingResults && (
                    <div className="space-y-6 animate-in fade-in-50 duration-500">
                      {/* Overall Risk Summary */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600">94%</div>
                            <div className="text-sm text-blue-700">Точность прогноза</div>
                          </CardContent>
                        </Card>
                        <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-orange-600">Средний</div>
                            <div className="text-sm text-orange-700">Общий риск</div>
                          </CardContent>
                        </Card>
                        <Card className="border-green-200 bg-green-50 dark:bg-green-900/20">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-green-600">7 дней</div>
                            <div className="text-sm text-green-700">Горизонт прогноза</div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Teacher Overload Predictions */}
                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-purple-600" />
                          Прогноз перегрузки преподавателей
                        </h3>
                        <div className="grid gap-4">
                          {forecastingResults.teachers.map((teacher: any, index: number) => (
                            <Card
                              key={index}
                              className={`border-2 ${
                                teacher.riskLevel === "high"
                                  ? "bg-red-900/10 border-red-500/20 dark:bg-red-900/20"
                                  : teacher.riskLevel === "medium"
                                    ? "bg-orange-900/10 border-orange-500/20 dark:bg-orange-900/20"
                                    : "bg-green-900/10 border-green-500/20 dark:bg-green-900/20"
                              }`}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <h4 className="font-semibold">{teacher.name}</h4>
                                    <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                                  </div>
                                  <Badge variant="outline" className={getRiskColor(teacher.riskLevel)}>
                                    {getRiskLabel(teacher.riskLevel)}
                                  </Badge>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mb-3">
                                  <div>
                                    <p className="text-sm text-muted-foreground">Текущая нагрузка</p>
                                    <p className="text-lg font-semibold">{teacher.currentLoad} ч/нед</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-muted-foreground">Прогноз нагрузки</p>
                                    <p className="text-lg font-semibold text-orange-600">
                                      {teacher.predictedLoad} ч/нед
                                    </p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-sm font-medium mb-2">Рекомендации:</p>
                                  <ul className="text-sm space-y-1">
                                    {teacher.recommendations.map((rec: string, i: number) => (
                                      <li key={i} className="flex items-center gap-2">
                                        <CheckCircle className="h-3 w-3 text-green-600" />
                                        {rec}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>

                      {/* Student Overload Predictions */}
                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                          Прогноз перегрузки студентов
                        </h3>
                        <div className="grid gap-4">
                          {forecastingResults.students.map((group: any, index: number) => (
                            <Card
                              key={index}
                              className={`border-2 ${
                                group.riskLevel === "high"
                                  ? "bg-red-900/10 border-red-500/20 dark:bg-red-900/20"
                                  : group.riskLevel === "medium"
                                    ? "bg-orange-900/10 border-orange-500/20 dark:bg-orange-900/20"
                                    : "bg-green-900/10 border-green-500/20 dark:bg-green-900/20"
                              }`}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <h4 className="font-semibold">Группа {group.group}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      Проблемные предметы: {group.subjects.join(", ")}
                                    </p>
                                  </div>
                                  <Badge variant="outline" className={getRiskColor(group.riskLevel)}>
                                    {getRiskLabel(group.riskLevel)}
                                  </Badge>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mb-3">
                                  <div>
                                    <p className="text-sm text-muted-foreground">Текущая нагрузка</p>
                                    <p className="text-lg font-semibold">{group.currentHours} ч/нед</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-muted-foreground">Прогноз нагрузки</p>
                                    <p className="text-lg font-semibold text-orange-600">
                                      {group.predictedHours} ч/нед
                                    </p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-sm font-medium mb-2">Рекомендации:</p>
                                  <ul className="text-sm space-y-1">
                                    {group.recommendations.map((rec: string, i: number) => (
                                      <li key={i} className="flex items-center gap-2">
                                        <CheckCircle className="h-3 w-3 text-green-600" />
                                        {rec}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                )}
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Teacher Workload Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Нагрузка учителей</CardTitle>
                <CardDescription>Сравнение фактической и максимальной нагрузки</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={teacherWorkloadData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
                    <YAxis />
                    <Tooltip
                      formatter={(value, name) => [
                        `${value} часов`,
                        name === "hours" ? "Фактическая нагрузка" : "Максимальная нагрузка",
                      ]}
                    />
                    <Bar dataKey="maxHours" fill="#e5e7eb" name="maxHours" />
                    <Bar dataKey="hours" fill="#3b82f6" name="hours" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Room Utilization Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Использование кабинетов</CardTitle>
                <CardDescription>Процент загруженности по типам кабинетов</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={roomUtilizationData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {roomUtilizationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, "Использование"]} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Schedule Efficiency Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Тренд эффективности расписания</CardTitle>
              <CardDescription>Динамика ключевых показателей за последние недели</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={scheduleEfficiencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="efficiency"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    name="Эффективность (%)"
                  />
                  <Line type="monotone" dataKey="coverage" stroke="#10b981" strokeWidth={3} name="Покрытие (%)" />
                  <Line type="monotone" dataKey="conflicts" stroke="#ef4444" strokeWidth={3} name="Конфликты" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Subject Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Распределение предметов</CardTitle>
              <CardDescription>Количество часов по предметам в неделю</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={subjectDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" angle={-45} textAnchor="end" height={80} fontSize={12} />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value} часов`, "Количество часов"]} />
                  <Area type="monotone" dataKey="hours" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-600" />
                ИИ-рекомендации
              </CardTitle>
              <CardDescription>Персонализированные предложения по оптимизации расписания</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiRecommendations.map((recommendation) => (
                <div key={recommendation.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        {getTypeIcon(recommendation.type)}
                      </div>
                      <div>
                        <h4 className="font-semibold">{recommendation.title}</h4>
                        <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className={getPriorityColor(recommendation.priority)}>
                      {getPriorityLabel(recommendation.priority)}
                    </Badge>
                  </div>
                  <div className="pl-11 space-y-2">
                    <div className="text-sm">
                      <span className="font-medium text-green-700 dark:text-green-300">Ожидаемый эффект:</span>{" "}
                      {recommendation.impact}
                    </div>
                    <Button size="sm" variant="outline" className="text-purple-600 border-purple-200 bg-transparent">
                      {recommendation.action}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
