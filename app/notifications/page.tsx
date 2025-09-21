"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Bell,
  Search,
  Filter,
  CheckCircle,
  AlertTriangle,
  Clock,
  Info,
  Trash2,
  KanbanSquareDashed as MarkAsUnread,
  Settings,
  Brain,
  Loader2,
  Crown,
  Check,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

interface Notification {
  id: number
  type: "info" | "warning" | "success" | "error"
  title: string
  message: string
  time: string
  read: boolean
  priority: "low" | "medium" | "high"
  category: "schedule" | "teacher" | "room" | "system"
}

interface AIRecommendation {
  id: string
  title: string
  description: string
  impact: "high" | "medium" | "low"
  difficulty: "easy" | "medium" | "hard"
  estimatedTime: string
  steps: string[]
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: "error",
    title: "Критическая проблема: Преподаватель заболел",
    message: "Преподаватель математики Иванова М.П. заболела. Требуется найти замену на завтра.",
    time: "5 минут назад",
    read: false,
    priority: "high",
    category: "teacher",
  },
  {
    id: 2,
    type: "success",
    title: "Расписание обновлено",
    message: "Расписание на следующую неделю успешно сгенерировано и опубликовано.",
    time: "1 час назад",
    read: false,
    priority: "medium",
    category: "schedule",
  },
  {
    id: 3,
    type: "info",
    title: "Освободился кабинет",
    message: "Кабинет физики №201 освободился на 3-ю пару из-за отмены занятия.",
    time: "2 часа назад",
    read: true,
    priority: "low",
    category: "room",
  },
  {
    id: 4,
    type: "warning",
    title: "Превышение нагрузки",
    message: "Преподаватель истории Козлов Д.С. превышает рекомендуемую недельную нагрузку на 3 часа.",
    time: "3 часа назад",
    read: true,
    priority: "medium",
    category: "teacher",
  },
  {
    id: 5,
    type: "error",
    title: "Конфликт в расписании",
    message: "Обнаружен конфликт: группа ИС-21 и ИС-22 назначены в один кабинет на одно время.",
    time: "4 часа назад",
    read: false,
    priority: "high",
    category: "schedule",
  },
  {
    id: 6,
    type: "info",
    title: "Обновление системы",
    message: "Система будет недоступна для технического обслуживания завтра с 02:00 до 04:00.",
    time: "1 день назад",
    read: true,
    priority: "low",
    category: "system",
  },
]

export default function NotificationsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>(mockNotifications)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isLoadingAI, setIsLoadingAI] = useState(false)
  const [aiRecommendations, setAiRecommendations] = useState<AIRecommendation[]>([])
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null)
  const [showAIDialog, setShowAIDialog] = useState(false)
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

  useEffect(() => {
    let filtered = notifications

    if (searchTerm) {
      filtered = filtered.filter(
        (notification) =>
          notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          notification.message.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((notification) => notification.type === typeFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((notification) => {
        if (statusFilter === "read") return notification.read
        if (statusFilter === "unread") return !notification.read
        return true
      })
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((notification) => notification.category === categoryFilter)
    }

    setFilteredNotifications(filtered)
  }, [notifications, searchTerm, typeFilter, statusFilter, categoryFilter])

  const generateAIRecommendations = async (notification: Notification) => {
    setIsLoadingAI(true)
    setShowAIDialog(true)

    // Simulate AI thinking process
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock AI recommendations based on notification type
    const mockRecommendations: AIRecommendation[] = [
      {
        id: "1",
        title: "Автоматическая замена преподавателя",
        description: "Найти преподавателя с подходящей квалификацией и свободным расписанием",
        impact: "high",
        difficulty: "easy",
        estimatedTime: "5 минут",
        steps: [
          "Проанализировать квалификацию всех преподавателей",
          "Найти свободные окна в расписании",
          "Предложить оптимальную замену",
          "Автоматически обновить расписание",
        ],
      },
      {
        id: "2",
        title: "Перенос занятий",
        description: "Перенести занятия на другое время или объединить с другими группами",
        impact: "medium",
        difficulty: "medium",
        estimatedTime: "15 минут",
        steps: [
          "Найти свободные временные слоты",
          "Проверить доступность кабинетов",
          "Уведомить студентов об изменениях",
          "Обновить расписание",
        ],
      },
      {
        id: "3",
        title: "Дистанционное проведение",
        description: "Организовать онлайн-занятие через интегрированные платформы",
        impact: "medium",
        difficulty: "easy",
        estimatedTime: "10 минут",
        steps: [
          "Создать онлайн-комнату в системе",
          "Отправить ссылки студентам",
          "Настроить запись занятия",
          "Обеспечить техническую поддержку",
        ],
      },
    ]

    setAiRecommendations(mockRecommendations)
    setIsLoadingAI(false)
  }

  const applyRecommendation = (recommendationId: string) => {
    setSelectedRecommendation(recommendationId)
    toast({
      title: "Рекомендация применена",
      description: "ИИ-решение успешно внедрено в систему",
    })
    setShowAIDialog(false)
  }

  const isCriticalNotification = (notification: Notification) => {
    return notification.priority === "high" && (notification.type === "error" || notification.type === "warning")
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-orange-600" />
      case "error":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      case "info":
      default:
        return <Info className="h-5 w-5 text-blue-600" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-l-green-500 bg-green-50 dark:bg-green-900/10"
      case "warning":
        return "border-l-orange-500 bg-orange-50 dark:bg-orange-900/10"
      case "error":
        return "border-l-red-500 bg-red-50 dark:bg-red-900/10"
      case "info":
      default:
        return "border-l-blue-500 bg-blue-50 dark:bg-blue-900/10"
    }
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

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "schedule":
        return "Расписание"
      case "teacher":
        return "Преподаватели"
      case "room":
        return "Кабинеты"
      case "system":
        return "Система"
      default:
        return category
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "medium":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "low":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "medium":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const markAsRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
    toast({
      title: "Уведомление прочитано",
      description: "Уведомление отмечено как прочитанное",
    })
  }

  const markAsUnread = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: false } : n)))
    toast({
      title: "Уведомление не прочитано",
      description: "Уведомление отмечено как непрочитанное",
    })
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
    toast({
      title: "Уведомление удалено",
      description: "Уведомление было удалено",
      variant: "destructive",
    })
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
    toast({
      title: "Все уведомления прочитаны",
      description: "Все уведомления отмечены как прочитанные",
    })
  }

  const unreadCount = notifications.filter((n) => !n.read).length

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
            <div className="flex items-center gap-3">
              <Bell className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-balance">Уведомления</h1>
                <p className="text-muted-foreground">
                  Центр уведомлений и оповещений системы
                  {unreadCount > 0 && (
                    <Badge variant="destructive" className="ml-2">
                      {unreadCount} непрочитанных
                    </Badge>
                  )}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Прочитать все
              </Button>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Настройки
              </Button>
            </div>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Фильтры и поиск
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Поиск по заголовку или содержанию..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full lg:w-40">
                    <SelectValue placeholder="Тип" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все типы</SelectItem>
                    <SelectItem value="info">Информация</SelectItem>
                    <SelectItem value="warning">Предупреждение</SelectItem>
                    <SelectItem value="success">Успех</SelectItem>
                    <SelectItem value="error">Ошибка</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-40">
                    <SelectValue placeholder="Статус" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все</SelectItem>
                    <SelectItem value="unread">Непрочитанные</SelectItem>
                    <SelectItem value="read">Прочитанные</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full lg:w-40">
                    <SelectValue placeholder="Категория" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все категории</SelectItem>
                    <SelectItem value="schedule">Расписание</SelectItem>
                    <SelectItem value="teacher">Преподаватели</SelectItem>
                    <SelectItem value="room">Кабинеты</SelectItem>
                    <SelectItem value="system">Система</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <div className="space-y-4">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`border-l-4 ${getNotificationColor(notification.type)} ${
                    !notification.read ? "shadow-md" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h3
                              className={`font-semibold ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                            >
                              {notification.title}
                            </h3>
                            {!notification.read && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                          </div>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {notification.time}
                            </div>
                            <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                              {getPriorityLabel(notification.priority)}
                            </Badge>
                            <Badge variant="secondary">{getCategoryLabel(notification.category)}</Badge>
                          </div>
                          {isCriticalNotification(notification) && (
                            <div className="pt-2">
                              <Dialog open={showAIDialog} onOpenChange={setShowAIDialog}>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 hover:from-purple-700 hover:to-blue-700"
                                    onClick={() => generateAIRecommendations(notification)}
                                  >
                                    <Brain className="h-4 w-4 mr-2" />
                                    ИИ-Рекомендация
                                    <Crown className="h-3 w-3 ml-1" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2">
                                      <Brain className="h-5 w-5 text-purple-600" />
                                      ИИ-Рекомендации для решения проблемы
                                      <Badge
                                        variant="outline"
                                        className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 border-purple-200"
                                      >
                                        <Crown className="h-3 w-3 mr-1" />
                                        Premium
                                      </Badge>
                                    </DialogTitle>
                                    <DialogDescription>
                                      Искусственный интеллект анализирует ситуацию и предлагает оптимальные решения
                                    </DialogDescription>
                                  </DialogHeader>

                                  {isLoadingAI ? (
                                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                      <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
                                      <div className="text-center space-y-2">
                                        <h3 className="font-semibold">ИИ анализирует ситуацию...</h3>
                                        <p className="text-sm text-muted-foreground">
                                          Обрабатываем данные о преподавателях, расписании и доступных ресурсах
                                        </p>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="space-y-4">
                                      <div className="grid gap-4">
                                        {aiRecommendations.map((recommendation) => (
                                          <Card
                                            key={recommendation.id}
                                            className={`cursor-pointer transition-all hover:shadow-md ${
                                              selectedRecommendation === recommendation.id
                                                ? "ring-2 ring-purple-500 bg-purple-50 dark:bg-purple-900/10"
                                                : ""
                                            }`}
                                            onClick={() => setSelectedRecommendation(recommendation.id)}
                                          >
                                            <CardContent className="p-4">
                                              <div className="flex items-start justify-between mb-3">
                                                <div className="flex-1">
                                                  <div className="flex items-center gap-2 mb-2">
                                                    <h4 className="font-semibold">{recommendation.title}</h4>
                                                    {selectedRecommendation === recommendation.id && (
                                                      <Check className="h-4 w-4 text-purple-600" />
                                                    )}
                                                  </div>
                                                  <p className="text-sm text-muted-foreground mb-3">
                                                    {recommendation.description}
                                                  </p>
                                                  <div className="flex items-center gap-2 mb-3">
                                                    <Badge className={getImpactColor(recommendation.impact)}>
                                                      Эффект:{" "}
                                                      {recommendation.impact === "high"
                                                        ? "Высокий"
                                                        : recommendation.impact === "medium"
                                                          ? "Средний"
                                                          : "Низкий"}
                                                    </Badge>
                                                    <Badge className={getDifficultyColor(recommendation.difficulty)}>
                                                      Сложность:{" "}
                                                      {recommendation.difficulty === "easy"
                                                        ? "Легко"
                                                        : recommendation.difficulty === "medium"
                                                          ? "Средне"
                                                          : "Сложно"}
                                                    </Badge>
                                                    <Badge variant="outline">⏱️ {recommendation.estimatedTime}</Badge>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="space-y-2">
                                                <h5 className="font-medium text-sm">Шаги выполнения:</h5>
                                                <ol className="text-sm text-muted-foreground space-y-1">
                                                  {recommendation.steps.map((step, index) => (
                                                    <li key={index} className="flex items-start gap-2">
                                                      <span className="flex-shrink-0 w-5 h-5 bg-purple-100 dark:bg-purple-900 text-purple-600 rounded-full text-xs flex items-center justify-center font-medium">
                                                        {index + 1}
                                                      </span>
                                                      {step}
                                                    </li>
                                                  ))}
                                                </ol>
                                              </div>
                                            </CardContent>
                                          </Card>
                                        ))}
                                      </div>

                                      <div className="flex justify-end gap-3 pt-4 border-t">
                                        <Button variant="outline" onClick={() => setShowAIDialog(false)}>
                                          Отмена
                                        </Button>
                                        <Button
                                          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                                          disabled={!selectedRecommendation}
                                          onClick={() =>
                                            selectedRecommendation && applyRecommendation(selectedRecommendation)
                                          }
                                        >
                                          <Brain className="h-4 w-4 mr-2" />
                                          Применить решение
                                        </Button>
                                      </div>
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {notification.read ? (
                          <Button variant="ghost" size="sm" onClick={() => markAsUnread(notification.id)}>
                            <MarkAsUnread className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Уведомления не найдены</h3>
                  <p className="text-muted-foreground">Попробуйте изменить параметры фильтрации</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
