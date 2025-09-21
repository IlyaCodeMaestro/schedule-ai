"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Headphones, Send, Bot, User, Phone, Clock, Loader2, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const quickQuestions = [
  "Как создать расписание?",
  "Как добавить преподавателя?",
  "Проблемы с интеграцией",
  "Настройка уведомлений",
  "Экспорт расписания",
  "Управление группами",
  "Аналитика и отчеты",
  "Настройка тарифного плана",
]

export function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState("")
  const [customMessage, setCustomMessage] = useState("")
  const [isAiThinking, setIsAiThinking] = useState(false)
  const [aiResponse, setAiResponse] = useState("")
  const [showContactForm, setShowContactForm] = useState(false)
  const { toast } = useToast()

  const handleQuickQuestion = async (question: string) => {
    setSelectedQuestion(question)
    setIsAiThinking(true)
    setAiResponse("")

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate AI response based on question
    const responses: { [key: string]: string } = {
      "Как создать расписание?":
        "Для создания расписания перейдите в раздел 'Генератор расписаний' → нажмите 'Создать новое расписание' → выберите параметры (группы, преподаватели, кабинеты) → нажмите 'Генерировать с ИИ'. Система автоматически создаст оптимальное расписание с учетом всех ограничений.",
      "Как добавить преподавателя?":
        "Перейдите в раздел 'Преподаватели' → нажмите кнопку 'Добавить преподавателя' → заполните форму (ФИО, предметы, контакты, ограничения по времени) → сохраните. Преподаватель будет доступен для назначения в расписании.",
      "Проблемы с интеграцией":
        "Проверьте настройки интеграции в разделе 'Настройки' → 'Внешний вид' → 'Интеграции'. Убедитесь, что API-ключи введены корректно. Если проблема сохраняется, обратитесь к полной поддержке.",
      "Настройка уведомлений":
        "В разделе 'Настройки' → 'Уведомления' вы можете настроить типы уведомлений (email, push, Telegram), выбрать события для уведомлений и настроить частоту отправки.",
      "Экспорт расписания":
        "В разделе 'Генератор расписаний' нажмите кнопку 'Экспорт' → выберите формат (PDF, Excel, CSV) → выберите период и группы → скачайте файл.",
      "Управление группами":
        "В разделе 'Группы' вы можете добавлять новые группы, назначать кураторов, настраивать предметы и количество часов, устанавливать ограничения по времени.",
      "Аналитика и отчеты":
        "Раздел 'Аналитика' содержит графики загруженности преподавателей, эффективности расписания, посещаемости и рекомендации ИИ для оптимизации.",
      "Настройка тарифного плана":
        "В разделе 'Настройки' → 'Подписка' вы можете просмотреть текущий план, сравнить тарифы и изменить подписку. Для смены плана свяжитесь с менеджером.",
    }

    setAiResponse(
      responses[question] ||
        "Извините, я не могу найти точный ответ на ваш вопрос. Рекомендую обратиться к полной поддержке для получения детальной помощи.",
    )
    setIsAiThinking(false)
  }

  const handleCustomMessage = async () => {
    if (!customMessage.trim()) return

    setIsAiThinking(true)
    setAiResponse("")

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2500))

    setAiResponse(
      "Спасибо за ваш вопрос! Я проанализировал вашу ситуацию. Для решения этой задачи рекомендую обратиться к нашей полной поддержке, где специалисты смогут предоставить персонализированную помощь с учетом специфики вашего учебного заведения.",
    )
    setIsAiThinking(false)
  }

  const handleContactSupport = () => {
    setShowContactForm(true)
  }

  const handleSubmitContactForm = () => {
    toast({
      title: "Заявка отправлена",
      description: "Наш специалист свяжется с вами в течение 30 минут",
    })
    setShowContactForm(false)
    setIsOpen(false)
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          {/* Pulsing ring animation */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-ping opacity-20"></div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse opacity-30"></div>

          <Button
            onClick={() => setIsOpen(true)}
            className="relative h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group"
          >
            <Headphones className="h-7 w-7 text-white group-hover:scale-110 transition-transform duration-200" />
          </Button>
        </div>
      </div>

      {/* Support Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto border-0 shadow-2xl">
          <DialogHeader className="space-y-4">
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1 animate-pulse">
                  <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
                    <img
                      src="/friendly-ai-robot-assistant-with-blue-and-purple-c.jpg"
                      alt="AI Assistant"
                      className="w-14 h-14 rounded-full animate-bounce"
                      style={{ animationDuration: "2s" }}
                    />
                  </div>
                </div>
                {/* Floating sparkles */}
                <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-yellow-400 animate-pulse" />
                <Sparkles
                  className="absolute -bottom-1 -left-1 h-3 w-3 text-blue-400 animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                />
              </div>
            </div>

            <div className="text-center">
              <DialogTitle className="flex items-center justify-center gap-2 text-2xl">
                <Bot className="h-6 w-6 text-blue-600 animate-pulse" />
                Виртуальный ассистент
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white animate-pulse">ИИ</Badge>
              </DialogTitle>
              <DialogDescription className="text-base mt-2">
                Привет! Я ваш умный помощник. Помогу быстро найти ответы или свяжу с поддержкой 🚀
              </DialogDescription>
            </div>
          </DialogHeader>

          {!showContactForm ? (
            <div className="space-y-6 animate-in fade-in-50 duration-500">
              {/* Quick Questions */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-purple-600" />
                  Популярные вопросы:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={question}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickQuestion(question)}
                      className="text-left justify-start h-auto p-4 text-sm bg-gray-800/50 hover:bg-gray-700/70 border-gray-600 hover:border-blue-400 transition-all duration-200 hover:scale-105 animate-in slide-in-from-left-5"
                      style={{ animationDelay: `${index * 0.1}s` }}
                      disabled={isAiThinking}
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mr-3 flex-shrink-0"></div>
                      {question}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Custom Message */}
              <div className="animate-in slide-in-from-bottom-5" style={{ animationDelay: "0.8s" }}>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Send className="h-4 w-4 text-blue-600" />
                  Или задайте свой вопрос:
                </h3>
                <div className="flex gap-3">
                  <Textarea
                    placeholder="Опишите вашу проблему или вопрос подробно..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    className="min-h-[100px] resize-none bg-gray-800/50 border-gray-600 focus:border-blue-400 transition-colors duration-200 text-white placeholder:text-gray-400"
                    disabled={isAiThinking}
                  />
                  <Button
                    onClick={handleCustomMessage}
                    disabled={!customMessage.trim() || isAiThinking}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-auto px-6 hover:scale-105 transition-all duration-200"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {(isAiThinking || aiResponse) && (
                <div className="border-2 border-gradient-to-r from-blue-200 to-purple-200 rounded-xl p-6 bg-gradient-to-br from-gray-800/50 to-blue-900/50 dark:from-gray-800/80 dark:to-blue-900/80 animate-in slide-in-from-bottom-5 duration-500">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {isAiThinking ? (
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
                            <div className="w-full h-full rounded-full bg-gray-800 dark:bg-gray-700 flex items-center justify-center">
                              <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                            </div>
                          </div>
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-ping opacity-20"></div>
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
                          <div className="w-full h-full rounded-full bg-gray-800 dark:bg-gray-700 flex items-center justify-center">
                            <Bot className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      {isAiThinking ? (
                        <div className="space-y-3">
                          <p className="text-sm text-muted-foreground font-medium">ИИ анализирует ваш вопрос...</p>
                          <div className="flex gap-2">
                            <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-bounce" />
                            <div
                              className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            />
                            <div
                              className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-bounce"
                              style={{ animationDelay: "0.4s" }}
                            />
                          </div>
                          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse"></div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 animate-in fade-in-50 duration-500">
                          <div className="bg-gray-800/80 dark:bg-gray-700/80 rounded-lg p-4 shadow-sm border border-gray-600 dark:border-gray-500">
                            <p className="text-sm leading-relaxed text-white dark:text-gray-100">{aiResponse}</p>
                          </div>
                          <div className="flex gap-3">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleContactSupport}
                              className="text-xs bg-black hover:bg-gray-900 border-gray-600 hover:border-gray-500 text-white transition-all duration-200"
                            >
                              <Phone className="h-3 w-3 mr-2" />
                              Связаться с поддержкой
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setAiResponse("")
                                setSelectedQuestion("")
                                setCustomMessage("")
                              }}
                              className="text-xs bg-black hover:bg-gray-900 border-gray-600 hover:border-gray-500 text-white transition-all duration-200"
                            >
                              Задать новый вопрос
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Support Button */}
              <div className="border-t pt-6 animate-in slide-in-from-bottom-5" style={{ animationDelay: "1s" }}>
                <Button
                  onClick={handleContactSupport}
                  variant="outline"
                  className="w-full bg-gray-800/50 hover:bg-gray-700/70 border-gray-600 hover:border-blue-400 transition-all duration-200 hover:scale-110 h-12"
                >
                  <User className="h-5 w-5 mr-3" />
                  Связаться с живым специалистом
                  <Clock className="h-4 w-4 ml-2 text-green-600" />
                </Button>
              </div>
            </div>
          ) : (
            /* Enhanced contact form with better styling and animations */
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center p-6 bg-gray-800/50 rounded-xl border-2 border-gray-600">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-white animate-pulse" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Поддержка 24/7</h3>
                <p className="text-sm text-muted-foreground">Наш специалист свяжется с вами в течение 30 минут</p>
                <div className="flex items-center justify-center gap-2 mt-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-600 font-medium">Онлайн</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="animate-in slide-in-from-left-5" style={{ animationDelay: "0.2s" }}>
                  <label className="text-sm font-medium block mb-2">Имя *</label>
                  <Input
                    placeholder="Ваше имя"
                    className="bg-gray-800/50 border-gray-600 focus:border-blue-400 transition-colors duration-200 text-white placeholder:text-gray-400"
                  />
                </div>
                <div className="animate-in slide-in-from-right-5" style={{ animationDelay: "0.3s" }}>
                  <label className="text-sm font-medium block mb-2">Телефон *</label>
                  <Input
                    placeholder="+7 (999) 123-45-67"
                    className="bg-gray-800/50 border-gray-600 focus:border-blue-400 transition-colors duration-200 text-white placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="animate-in slide-in-from-left-5" style={{ animationDelay: "0.4s" }}>
                <label className="text-sm font-medium block mb-2">Email *</label>
                <Input
                  placeholder="your@email.com"
                  className="bg-gray-800/50 border-gray-600 focus:border-blue-400 transition-colors duration-200 resize-none text-white placeholder:text-gray-400"
                />
              </div>

              <div className="animate-in slide-in-from-left-5" style={{ animationDelay: "0.5s" }}>
                <label className="text-sm font-medium block mb-2">Описание проблемы *</label>
                <Textarea
                  placeholder="Подробно опишите вашу проблему или вопрос..."
                  className="min-h-[120px] bg-gray-800/50 border-gray-600 focus:border-blue-400 transition-colors duration-200 resize-none text-white placeholder:text-gray-400"
                />
              </div>

              <div className="flex gap-3 animate-in slide-in-from-bottom-5" style={{ animationDelay: "0.6s" }}>
                <Button
                  onClick={() => setShowContactForm(false)}
                  variant="outline"
                  className="flex-1 bg-gray-800/50 hover:bg-gray-700/70 border-gray-600 hover:border-gray-500 transition-all duration-200"
                >
                  Назад
                </Button>
                <Button
                  onClick={handleSubmitContactForm}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 transition-all duration-200"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Отправить заявку
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
