"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Users, BookOpen, MapPin, Calendar, TrendingUp, AlertCircle, CheckCircle, Clock } from "lucide-react"
import { Sidebar } from "@/components/sidebar"

export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated")
    if (!auth) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  if (!isAuthenticated) {
    return <div>Загрузка...</div>
  }

  const stats = [
    { title: "Преподаватели", value: "24", icon: Users, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/20" },
    {
      title: "Группы",
      value: "12",
      icon: BookOpen,
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-900/20",
    },
    { title: "Аудитории", value: "18", icon: MapPin, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/20" },
    {
      title: "Расписаний",
      value: "3",
      icon: Calendar,
      color: "text-orange-600",
      bg: "bg-orange-100 dark:bg-orange-900/20",
    },
  ]

  const notifications = [
    {
      id: 1,
      type: "warning",
      message: "Преподаватель математики заболел - требуется замена",
      time: "5 мин назад",
      status: "pending",
    },
    {
      id: 2,
      type: "success",
      message: "Расписание на следующую неделю успешно сгенерировано",
      time: "1 час назад",
      status: "completed",
    },
    { id: 3, type: "info", message: "Аудитория физики освободилась на 3-ю пару", time: "2 часа назад", status: "info" },
    {
      id: 4,
      type: "warning",
      message: "Превышена нагрузка преподавателя истории",
      time: "3 часа назад",
      status: "pending",
    },
  ]

  const getNotificationIcon = (type: string, status: string) => {
    if (status === "completed") return <CheckCircle className="h-4 w-4 text-green-600" />
    if (type === "warning") return <AlertCircle className="h-4 w-4 text-orange-600" />
    return <Clock className="h-4 w-4 text-blue-600" />
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Добро пожаловать в ScheduleAI</h1>
              <p className="text-muted-foreground">Управляйте расписанием с помощью искусственного интеллекта</p>
            </div>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Calendar className="h-4 w-4 mr-2" />
              Создать расписание
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <Card key={stat.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Notifications */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Уведомления
                    </CardTitle>
                    <CardDescription>Последние события в системе</CardDescription>
                  </div>
                  <Badge variant="secondary">{notifications.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    {getNotificationIcon(notification.type, notification.status)}
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{notification.message}</p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Быстрые действия</CardTitle>
                <CardDescription>Часто используемые функции</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => router.push("/teachers")}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Управление преподавателями
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => router.push("/classes")}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Управление группами
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => router.push("/rooms")}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Управление аудиториями
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => router.push("/analytics")}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Аналитика
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
