"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Settings, User, Bell, Palette, CreditCard, Crown, Check } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [theme, setTheme] = useState("system")
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    schedule: true,
    conflicts: true,
    substitutions: true,
  })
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

  const handleSaveProfile = () => {
    toast({
      title: "Профиль обновлен",
      description: "Ваши данные успешно сохранены",
    })
  }

  const handleSaveNotifications = () => {
    toast({
      title: "Настройки уведомлений сохранены",
      description: "Ваши предпочтения по уведомлениям обновлены",
    })
  }

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
    toast({
      title: "Тема изменена",
      description: `Установлена ${newTheme === "light" ? "светлая" : newTheme === "dark" ? "темная" : "системная"} тема`,
    })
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
          <div className="flex items-center gap-3">
            <Settings className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-balance">Настройки</h1>
              <p className="text-muted-foreground">Управление профилем, уведомлениями и подпиской</p>
            </div>
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile">Профиль</TabsTrigger>
              <TabsTrigger value="notifications">Уведомления</TabsTrigger>
              <TabsTrigger value="appearance">Внешний вид</TabsTrigger>
              <TabsTrigger value="subscription">Подписка</TabsTrigger>
            </TabsList>

            {/* Profile Settings */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Профиль пользователя
                  </CardTitle>
                  <CardDescription>Управление личной информацией и настройками аккаунта</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Имя</Label>
                      <Input id="firstName" defaultValue="Иван" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Фамилия</Label>
                      <Input id="lastName" defaultValue="Иванов" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue="admin@school.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Телефон</Label>
                      <Input id="phone" defaultValue="+7 (999) 123-45-67" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="school">Учебное заведение</Label>
                      <Input id="school" defaultValue="КазНУ им. аль-Фараби" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="position">Должность</Label>
                      <Input id="position" defaultValue="Заместитель декана" />
                    </div>
                  </div>
                  <Button
                    onClick={handleSaveProfile}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Сохранить изменения
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Settings */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Настройки уведомлений
                  </CardTitle>
                  <CardDescription>Управление способами получения уведомлений</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-notifications">Email уведомления</Label>
                        <p className="text-sm text-muted-foreground">Получать уведомления на электронную почту</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={notifications.email}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-notifications">Push уведомления</Label>
                        <p className="text-sm text-muted-foreground">Получать уведомления в браузере</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={notifications.push}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="schedule-notifications">Изменения расписания</Label>
                        <p className="text-sm text-muted-foreground">Уведомления об изменениях в расписании</p>
                      </div>
                      <Switch
                        id="schedule-notifications"
                        checked={notifications.schedule}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, schedule: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="conflict-notifications">Конфликты</Label>
                        <p className="text-sm text-muted-foreground">Уведомления о конфликтах в расписании</p>
                      </div>
                      <Switch
                        id="conflict-notifications"
                        checked={notifications.conflicts}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, conflicts: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="substitution-notifications">Замены</Label>
                        <p className="text-sm text-muted-foreground">Уведомления о заменах учителей</p>
                      </div>
                      <Switch
                        id="substitution-notifications"
                        checked={notifications.substitutions}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, substitutions: checked })}
                      />
                    </div>
                  </div>
                  <Button
                    onClick={handleSaveNotifications}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Сохранить настройки
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Appearance Settings */}
            <TabsContent value="appearance">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Внешний вид
                  </CardTitle>
                  <CardDescription>Настройка темы и интерфейса приложения</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Тема оформления</Label>
                      <p className="text-sm text-muted-foreground mb-3">Выберите предпочитаемую тему</p>
                      <div className="grid grid-cols-3 gap-3">
                        <Button
                          variant={theme === "light" ? "default" : "outline"}
                          onClick={() => handleThemeChange("light")}
                          className="h-20 flex-col"
                        >
                          <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded mb-2" />
                          Светлая
                        </Button>
                        <Button
                          variant={theme === "dark" ? "default" : "outline"}
                          onClick={() => handleThemeChange("dark")}
                          className="h-20 flex-col"
                        >
                          <div className="w-8 h-8 bg-gray-800 border-2 border-gray-600 rounded mb-2" />
                          Темная
                        </Button>
                        <Button
                          variant={theme === "system" ? "default" : "outline"}
                          onClick={() => handleThemeChange("system")}
                          className="h-20 flex-col"
                        >
                          <div className="w-8 h-8 bg-gradient-to-r from-white to-gray-800 border-2 border-gray-400 rounded mb-2" />
                          Системная
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Subscription Settings */}
            <TabsContent value="subscription">
              <div className="space-y-6">
                <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-purple-600" />
                      Текущая подписка
                    </CardTitle>
                    <CardDescription>Управление тарифным планом и оплатой</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                          🏆 University Premium
                        </h3>
                        <p className="text-purple-700 dark:text-purple-300">Активна до 15 января 2025</p>
                      </div>
                      <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">Активна</Badge>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {/* Demo Plan */}
                  <Card className="border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        Демо версия
                        <Badge variant="secondary">Бесплатно</Badge>
                      </CardTitle>
                      <CardDescription>Полный функционал для ознакомления</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-3xl font-bold">Бесплатно</div>
                      <p className="text-sm text-muted-foreground">30 дней пробного периода</p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Весь функционал доступен
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          До 10 преподавателей
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          До 20 групп
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          ИИ-генерация расписания
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Базовая аналитика
                        </li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        Попробовать бесплатно
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Pro School Plan */}
                  <Card className="border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        Pro (для школ)
                        <Badge className="bg-blue-100 text-blue-800">Школы</Badge>
                      </CardTitle>
                      <CardDescription>Полноценное решение для школ</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-3xl font-bold">
                        89 900₸ <span className="text-sm font-normal">/месяц</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          До 50 учителей
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Реальная ИИ-оптимизация расписания
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Интеграция с BilimClass
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Автоматические уведомления (email + Telegram)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Отчёты по нагрузке учителей и посещаемости
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Поддержка по email
                        </li>
                      </ul>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                        Выбрать план
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Premium School Plan */}
                  <Card className="border-purple-200 relative">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">Популярный</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        Premium School
                        <Badge className="bg-purple-100 text-purple-800">Сети школ</Badge>
                      </CardTitle>
                      <CardDescription>Для сетей школ и крупных учреждений</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-3xl font-bold">
                        149 900₸ <span className="text-sm font-normal">/месяц</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Неограниченное кол-во учителей
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Всё из Pro +
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          White-label (брендирование под школу/сеть)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          API-доступ для интеграций
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Расширенная аналитика (эффективность, успеваемость)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Приоритетная поддержка 24/7
                        </li>
                      </ul>
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                        Выбрать план
                      </Button>
                    </CardContent>
                  </Card>

                  {/* University Pro Plan */}
                  <Card className="border-green-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        🎓 University Pro
                        <Badge className="bg-green-100 text-green-800">Университеты</Badge>
                      </CardTitle>
                      <CardDescription>Для частных колледжей и небольших университетов</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-3xl font-bold">
                        129 900₸ <span className="text-sm font-normal">/месяц</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          До 150 преподавателей
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Реальная ИИ-оптимизация расписания потоков
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Интеграция с университетской LMS (Platonus, Moodle)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Автоматический учёт посещаемости
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Отчёты по нагрузке факультетов
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          ИИ-прогнозирование перегрузки преподавателей и студентов
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Поддержка по email
                        </li>
                      </ul>
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                        Выбрать план
                      </Button>
                    </CardContent>
                  </Card>

                  {/* University Premium Plan */}
                  <Card className="border-gold-200 relative lg:col-span-2 xl:col-span-1">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">🏆 Премиум</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        🏆 University Premium
                        <Badge className="bg-yellow-100 text-yellow-800">Крупные ВУЗы</Badge>
                      </CardTitle>
                      <CardDescription>Для крупных университетов и холдингов</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-3xl font-bold">
                        199 900₸ <span className="text-sm font-normal">/месяц</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Неограниченное количество преподавателей и групп
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Всё из University Pro +
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          ИИ-прогнозирование перегрузки преподавателей и студентов
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          White-label (логотип, домен университета)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          SLA 99.9% и круглосуточная поддержка
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Персональный аккаунт-менеджер
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          Детализированная аналитика: посещаемость, перегрузка, эффективность
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          API-доступ для полной кастомизации
                        </li>
                      </ul>
                      <Button
                        className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                        disabled
                      >
                        Текущий план
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Способ оплаты
                    </CardTitle>
                    <CardDescription>Управление методами оплаты</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded text-white text-xs flex items-center justify-center font-bold">
                          VISA
                        </div>
                        <div>
                          <p className="font-medium">•••• •••• •••• 4242</p>
                          <p className="text-sm text-muted-foreground">Истекает 12/26</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Изменить
                      </Button>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Добавить способ оплаты
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
