"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, BookOpen, MapPin, Brain, Sparkles, Star, Zap, TrendingUp, Shield } from "lucide-react"

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      router.push("/dashboard")
    }, 1000)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate registration
    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true")
      router.push("/dashboard")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-1/2 w-60 h-60 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>

        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-60 animate-bounce animation-delay-1000"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-300 rounded-full opacity-40 animate-bounce animation-delay-3000"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-blue-300 rounded-full opacity-50 animate-bounce animation-delay-5000"></div>
      </div>

      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left side - Enhanced Branding */}
        <div className="space-y-10 text-center lg:text-left">
          <div className="space-y-6">
            <div className="flex items-center justify-center lg:justify-start gap-4 animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
                <div className="relative p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform hover:scale-110 transition-transform duration-300">
                  <Brain className="h-10 w-10 text-white animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                  ScheduleAI
                </h1>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse animation-delay-200" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse animation-delay-400" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse animation-delay-600" />
                  <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse animation-delay-800" />
                  <span className="text-sm text-gray-300 ml-2">AI Platform</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 animate-fade-in animation-delay-500">
              <p className="text-2xl text-gray-200 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Революционная платформа для автоматического составления расписаний с использованием ИИ
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-yellow-400" />
                  <span>Мгновенная оптимизация</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span>99.9% точность</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-blue-400" />
                  <span>Безопасность</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto lg:mx-0">
            <div className="group flex items-center gap-4 p-6 bg-gradient-to-br from-slate-800/80 to-slate-700/80 rounded-2xl backdrop-blur-sm border border-slate-600/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 animate-fade-in animation-delay-1000">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">Преподаватели</div>
                <div className="text-sm text-gray-400">Управление</div>
              </div>
            </div>

            <div className="group flex items-center gap-4 p-6 bg-gradient-to-br from-slate-800/80 to-slate-700/80 rounded-2xl backdrop-blur-sm border border-slate-600/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 animate-fade-in animation-delay-1200">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">Группы</div>
                <div className="text-sm text-gray-400">Организация</div>
              </div>
            </div>

            <div className="group flex items-center gap-4 p-6 bg-gradient-to-br from-slate-800/80 to-slate-700/80 rounded-2xl backdrop-blur-sm border border-slate-600/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105 animate-fade-in animation-delay-1400">
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">Аудитории</div>
                <div className="text-sm text-gray-400">Ресурсы</div>
              </div>
            </div>

            <div className="group flex items-center gap-4 p-6 bg-gradient-to-br from-slate-800/80 to-slate-700/80 rounded-2xl backdrop-blur-sm border border-slate-600/50 hover:border-orange-500/50 transition-all duration-300 transform hover:scale-105 animate-fade-in animation-delay-1600">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">ИИ</div>
                <div className="text-sm text-gray-400">Аналитика</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Enhanced Auth Forms */}
        <div className="animate-fade-in animation-delay-800">
          <Card className="w-full max-w-md mx-auto backdrop-blur-xl bg-slate-800/90 border-slate-600/50 shadow-2xl transform hover:scale-105 transition-all duration-300">
            <CardHeader className="text-center space-y-4">
              <CardTitle className="text-3xl font-bold text-white">Добро пожаловать</CardTitle>
              <CardDescription className="text-gray-300 text-lg">
                Войдите в систему или создайте новый аккаунт
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-slate-700/50 border border-slate-600/50">
                  <TabsTrigger
                    value="login"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
                  >
                    Вход
                  </TabsTrigger>
                  <TabsTrigger
                    value="register"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
                  >
                    Регистрация
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="space-y-6 mt-6">
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="admin@university.com"
                        required
                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-white">
                        Пароль
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 transform hover:scale-105 transition-all duration-300 shadow-lg"
                      disabled={isLoading}
                    >
                      {isLoading ? "Вход..." : "Войти"}
                    </Button>
                  </form>
                  <Button variant="link" className="w-full text-sm text-gray-300 hover:text-white">
                    Забыли пароль?
                  </Button>
                </TabsContent>

                <TabsContent value="register" className="space-y-6 mt-6">
                  <form onSubmit={handleRegister} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white">
                        Имя
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Иван Иванов"
                        required
                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email-reg" className="text-white">
                        Email
                      </Label>
                      <Input
                        id="email-reg"
                        type="email"
                        placeholder="admin@university.com"
                        required
                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password-reg" className="text-white">
                        Пароль
                      </Label>
                      <Input
                        id="password-reg"
                        type="password"
                        placeholder="••••••••"
                        required
                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="school" className="text-white">
                        Учебное заведение
                      </Label>
                      <Input
                        id="school"
                        type="text"
                        placeholder="КазНУ им. аль-Фараби"
                        required
                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 transform hover:scale-105 transition-all duration-300 shadow-lg"
                      disabled={isLoading}
                    >
                      {isLoading ? "Создание..." : "Создать аккаунт"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-500 { animation-delay: 0.5s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-1200 { animation-delay: 1.2s; }
        .animation-delay-1400 { animation-delay: 1.4s; }
        .animation-delay-1600 { animation-delay: 1.6s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-3000 { animation-delay: 3s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-5000 { animation-delay: 5s; }
      `}</style>
    </div>
  )
}
