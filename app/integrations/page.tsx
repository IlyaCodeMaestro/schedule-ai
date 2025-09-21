"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Sidebar } from "@/components/sidebar"
import {
  Video,
  Calendar,
  MessageCircle,
  Phone,
  GraduationCap,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Loader2,
  Zap,
  Globe,
  Users,
} from "lucide-react"

interface Integration {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  category: "communication" | "education" | "calendar"
  isConnected: boolean
  features: string[]
}

export default function IntegrationsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const [connectingId, setConnectingId] = useState<string | null>(null)
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "zoom",
      name: "Zoom",
      description: "Видеоконференции и онлайн-занятия",
      icon: <Video className="h-6 w-6" />,
      category: "communication",
      isConnected: false,
      features: ["Автоматическое создание комнат", "Интеграция с расписанием", "Запись занятий"],
    },
    {
      id: "google-calendar",
      name: "Google Calendar",
      description: "Синхронизация расписания с календарем",
      icon: <Calendar className="h-6 w-6" />,
      category: "calendar",
      isConnected: true,
      features: ["Двусторонняя синхронизация", "Уведомления", "Общий доступ"],
    },
    {
      id: "telegram",
      name: "Telegram",
      description: "Уведомления и чат-бот для студентов",
      icon: <MessageCircle className="h-6 w-6" />,
      category: "communication",
      isConnected: true,
      features: ["Мгновенные уведомления", "Чат-бот поддержки", "Групповые чаты"],
    },
    {
      id: "whatsapp",
      name: "WhatsApp Business",
      description: "Уведомления через WhatsApp",
      icon: <Phone className="h-6 w-6" />,
      category: "communication",
      isConnected: false,
      features: ["Массовые рассылки", "Шаблоны сообщений", "Статистика доставки"],
    },
    {
      id: "platonus",
      name: "Platonus.kz",
      description: "Интеграция с университетской системой",
      icon: <GraduationCap className="h-6 w-6" />,
      category: "education",
      isConnected: false,
      features: ["Импорт студентов", "Синхронизация оценок", "Отчеты посещаемости"],
    },
    {
      id: "bilimclass",
      name: "BilimClass",
      description: "Электронный журнал и LMS",
      icon: <BookOpen className="h-6 w-6" />,
      category: "education",
      isConnected: false,
      features: ["Электронный журнал", "Домашние задания", "Родительский контроль"],
    },
  ])

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated")
    if (!auth) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const handleToggleIntegration = async (integrationId: string) => {
    const integration = integrations.find((i) => i.id === integrationId)
    if (!integration) return

    setConnectingId(integrationId)

    // Simulate connection process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIntegrations((prev) => prev.map((i) => (i.id === integrationId ? { ...i, isConnected: !i.isConnected } : i)))

    toast({
      title: integration.isConnected ? "Интеграция отключена" : "Интеграция подключена",
      description: integration.isConnected
        ? `${integration.name} успешно отключен`
        : `${integration.name} успешно подключен и настроен`,
    })

    setConnectingId(null)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "communication":
        return <MessageCircle className="h-4 w-4" />
      case "education":
        return <GraduationCap className="h-4 w-4" />
      case "calendar":
        return <Calendar className="h-4 w-4" />
      default:
        return <Globe className="h-4 w-4" />
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case "communication":
        return "Коммуникации"
      case "education":
        return "Образование"
      case "calendar":
        return "Календари"
      default:
        return "Другое"
    }
  }

  const groupedIntegrations = integrations.reduce(
    (acc, integration) => {
      if (!acc[integration.category]) {
        acc[integration.category] = []
      }
      acc[integration.category].push(integration)
      return acc
    },
    {} as Record<string, Integration[]>,
  )

  if (!isAuthenticated) {
    return <div>Загрузка...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <Zap className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Интеграции</h1>
                <p className="text-blue-100 text-lg">Подключите внешние сервисы для расширения функционала</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-300" />
                  <span className="font-semibold">Активных</span>
                </div>
                <div className="text-2xl font-bold">{integrations.filter((i) => i.isConnected).length}</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-5 w-5 text-blue-300" />
                  <span className="font-semibold">Доступных</span>
                </div>
                <div className="text-2xl font-bold">{integrations.length}</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-purple-300" />
                  <span className="font-semibold">Premium</span>
                </div>
                <div className="text-2xl font-bold">{integrations.filter((i) => i.isPremium).length}</div>
              </div>
            </div>
          </div>

          {/* Integrations by Category */}
          {Object.entries(groupedIntegrations).map(([category, categoryIntegrations]) => (
            <div key={category} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                  {getCategoryIcon(category)}
                </div>
                <h2 className="text-xl font-semibold">{getCategoryName(category)}</h2>
                <Badge variant="outline" className="ml-auto">
                  {categoryIntegrations.length} сервисов
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryIntegrations.map((integration) => (
                  <Card
                    key={integration.id}
                    className="relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    {/* removed Premium badge */}
                    {/* {integration.isPremium && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">Premium</Badge>
                      </div>
                    )} */}

                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-3 rounded-xl ${
                            integration.isConnected
                              ? "bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 text-green-600"
                              : "bg-gradient-to-r from-gray-100 to-slate-100 dark:from-gray-800/50 dark:to-slate-800/50 text-gray-600"
                          }`}
                        >
                          {integration.icon}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2">
                            {integration.name}
                            {integration.isConnected && <CheckCircle className="h-4 w-4 text-green-600" />}
                          </CardTitle>
                          <CardDescription className="text-sm">{integration.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-muted-foreground">Возможности:</h4>
                        <ul className="space-y-1">
                          {integration.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={integration.isConnected}
                            onCheckedChange={() => handleToggleIntegration(integration.id)}
                            disabled={connectingId === integration.id}
                          />
                          <span className="text-sm font-medium">
                            {integration.isConnected ? "Подключено" : "Отключено"}
                          </span>
                        </div>

                        <Button
                          size="sm"
                          variant={integration.isConnected ? "outline" : "default"}
                          onClick={() => handleToggleIntegration(integration.id)}
                          disabled={connectingId === integration.id}
                          className={
                            integration.isConnected
                              ? "hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20"
                              : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          }
                        >
                          {connectingId === integration.id ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              {integration.isConnected ? "Отключение..." : "Подключение..."}
                            </>
                          ) : integration.isConnected ? (
                            "Отключить"
                          ) : (
                            "Подключить"
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}

          {/* Help Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Нужна помощь с настройкой?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Наши специалисты помогут настроить любую интеграцию под ваши потребности.
                  </p>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Связаться с поддержкой
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
