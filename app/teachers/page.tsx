"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Search, Filter, Edit, Trash2, Mail, Phone, Clock } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

interface Teacher {
  id: number
  name: string
  email: string
  phone: string
  subject: string
  maxHoursPerWeek: number
  availableDays: string[]
  experience: number
  status: "active" | "inactive"
}

const mockTeachers: Teacher[] = [
  {
    id: 1,
    name: "Иванова Мария Петровна",
    email: "ivanova@school.com",
    phone: "+7 (999) 123-45-67",
    subject: "Математика",
    maxHoursPerWeek: 24,
    availableDays: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница"],
    experience: 15,
    status: "active",
  },
  {
    id: 2,
    name: "Петров Алексей Иванович",
    email: "petrov@school.com",
    phone: "+7 (999) 234-56-78",
    subject: "Физика",
    maxHoursPerWeek: 20,
    availableDays: ["Понедельник", "Среда", "Четверг", "Пятница"],
    experience: 8,
    status: "active",
  },
  {
    id: 3,
    name: "Сидорова Елена Александровна",
    email: "sidorova@school.com",
    phone: "+7 (999) 345-67-89",
    subject: "Русский язык",
    maxHoursPerWeek: 22,
    availableDays: ["Вторник", "Среда", "Четверг", "Пятница"],
    experience: 12,
    status: "active",
  },
  {
    id: 4,
    name: "Козлов Дмитрий Сергеевич",
    email: "kozlov@school.com",
    phone: "+7 (999) 456-78-90",
    subject: "История",
    maxHoursPerWeek: 18,
    availableDays: ["Понедельник", "Вторник", "Четверг"],
    experience: 5,
    status: "inactive",
  },
]

const subjects = [
  "Математика",
  "Физика",
  "Химия",
  "Биология",
  "Русский язык",
  "Литература",
  "История",
  "География",
  "Английский язык",
  "Информатика",
  "Физкультура",
]
const weekDays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"]

export default function TeachersPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers)
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>(mockTeachers)
  const [searchTerm, setSearchTerm] = useState("")
  const [subjectFilter, setSubjectFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null)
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
    let filtered = teachers

    if (searchTerm) {
      filtered = filtered.filter(
        (teacher) =>
          teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teacher.subject.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (subjectFilter !== "all") {
      filtered = filtered.filter((teacher) => teacher.subject === subjectFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((teacher) => teacher.status === statusFilter)
    }

    setFilteredTeachers(filtered)
  }, [teachers, searchTerm, subjectFilter, statusFilter])

  const handleAddTeacher = (formData: FormData) => {
    const newTeacher: Teacher = {
      id: Math.max(...teachers.map((t) => t.id)) + 1,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      subject: formData.get("subject") as string,
      maxHoursPerWeek: Number.parseInt(formData.get("maxHours") as string),
      availableDays: formData.getAll("availableDays") as string[],
      experience: Number.parseInt(formData.get("experience") as string),
      status: "active",
    }

    setTeachers([...teachers, newTeacher])
    setIsAddDialogOpen(false)
    toast({
      title: "Преподаватель добавлен",
      description: `${newTeacher.name} успешно добавлен в систему.`,
    })
  }

  const handleEditTeacher = (formData: FormData) => {
    if (!editingTeacher) return

    const updatedTeacher: Teacher = {
      ...editingTeacher,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      subject: formData.get("subject") as string,
      maxHoursPerWeek: Number.parseInt(formData.get("maxHours") as string),
      availableDays: formData.getAll("availableDays") as string[],
      experience: Number.parseInt(formData.get("experience") as string),
    }

    setTeachers(teachers.map((t) => (t.id === editingTeacher.id ? updatedTeacher : t)))
    setEditingTeacher(null)
    toast({
      title: "Преподаватель обновлен",
      description: `Данные ${updatedTeacher.name} успешно обновлены.`,
    })
  }

  const handleDeleteTeacher = (id: number) => {
    const teacher = teachers.find((t) => t.id === id)
    setTeachers(teachers.filter((t) => t.id !== id))
    toast({
      title: "Преподаватель удален",
      description: `${teacher?.name} удален из системы.`,
      variant: "destructive",
    })
  }

  const toggleTeacherStatus = (id: number) => {
    setTeachers(
      teachers.map((t) => (t.id === id ? { ...t, status: t.status === "active" ? "inactive" : "active" } : t)),
    )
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
              <h1 className="text-3xl font-bold text-balance">Управление преподавателями</h1>
              <p className="text-muted-foreground">Добавляйте, редактируйте и управляйте преподавательским составом</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить преподавателя
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Добавить нового преподавателя</DialogTitle>
                  <DialogDescription>Заполните информацию о новом преподавателе</DialogDescription>
                </DialogHeader>
                <TeacherForm onSubmit={handleAddTeacher} />
              </DialogContent>
            </Dialog>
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
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Поиск по имени, email или предмету..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Предмет" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все предметы</SelectItem>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Статус" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все статусы</SelectItem>
                    <SelectItem value="active">Активные</SelectItem>
                    <SelectItem value="inactive">Неактивные</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Teachers Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Список преподавателей</CardTitle>
                  <CardDescription>
                    Найдено {filteredTeachers.length} из {teachers.length} преподавателей
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Имя</TableHead>
                      <TableHead>Предмет</TableHead>
                      <TableHead>Контакты</TableHead>
                      <TableHead>Нагрузка</TableHead>
                      <TableHead>Доступные дни</TableHead>
                      <TableHead>Опыт</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTeachers.map((teacher) => (
                      <TableRow key={teacher.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{teacher.name}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{teacher.subject}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="h-3 w-3" />
                              {teacher.email}
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              {teacher.phone}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {teacher.maxHoursPerWeek} ч/нед
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {teacher.availableDays.slice(0, 3).map((day) => (
                              <Badge key={day} variant="secondary" className="text-xs">
                                {day.slice(0, 2)}
                              </Badge>
                            ))}
                            {teacher.availableDays.length > 3 && (
                              <Badge variant="secondary" className="text-xs">
                                +{teacher.availableDays.length - 3}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{teacher.experience} лет</TableCell>
                        <TableCell>
                          <Badge
                            variant={teacher.status === "active" ? "default" : "secondary"}
                            className={
                              teacher.status === "active"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : ""
                            }
                          >
                            {teacher.status === "active" ? "Активен" : "Неактивен"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="icon" onClick={() => setEditingTeacher(teacher)}>
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle>Редактировать преподавателя</DialogTitle>
                                  <DialogDescription>Изменить информацию о преподавателе</DialogDescription>
                                </DialogHeader>
                                <TeacherForm
                                  teacher={editingTeacher}
                                  onSubmit={handleEditTeacher}
                                  onCancel={() => setEditingTeacher(null)}
                                />
                              </DialogContent>
                            </Dialog>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteTeacher(teacher.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

function TeacherForm({
  teacher,
  onSubmit,
  onCancel,
}: {
  teacher?: Teacher | null
  onSubmit: (formData: FormData) => void
  onCancel?: () => void
}) {
  const [selectedDays, setSelectedDays] = useState<string[]>(teacher?.availableDays || [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    // Add selected days to form data
    selectedDays.forEach((day) => {
      formData.append("availableDays", day)
    })

    onSubmit(formData)
  }

  const handleDayChange = (day: string, checked: boolean) => {
    if (checked) {
      setSelectedDays([...selectedDays, day])
    } else {
      setSelectedDays(selectedDays.filter((d) => d !== day))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Полное имя *</Label>
          <Input id="name" name="name" defaultValue={teacher?.name} placeholder="Иванова Мария Петровна" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={teacher?.email}
            placeholder="teacher@university.kz"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Телефон</Label>
          <Input id="phone" name="phone" defaultValue={teacher?.phone} placeholder="+7 (999) 123-45-67" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Предмет *</Label>
          <Select name="subject" defaultValue={teacher?.subject} required>
            <SelectTrigger>
              <SelectValue placeholder="Выберите предмет" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((subject) => (
                <SelectItem key={subject} value={subject}>
                  {subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="maxHours">Максимум часов в неделю *</Label>
          <Input
            id="maxHours"
            name="maxHours"
            type="number"
            min="1"
            max="40"
            defaultValue={teacher?.maxHoursPerWeek}
            placeholder="24"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="experience">Опыт работы (лет)</Label>
          <Input
            id="experience"
            name="experience"
            type="number"
            min="0"
            max="50"
            defaultValue={teacher?.experience}
            placeholder="5"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label>Доступные дни недели *</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {weekDays.map((day) => (
            <div key={day} className="flex items-center space-x-2">
              <Checkbox
                id={day}
                checked={selectedDays.includes(day)}
                onCheckedChange={(checked) => handleDayChange(day, checked as boolean)}
              />
              <Label htmlFor={day} className="text-sm font-normal">
                {day}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Отмена
          </Button>
        )}
        <Button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          {teacher ? "Сохранить изменения" : "Добавить преподавателя"}
        </Button>
      </div>
    </form>
  )
}
