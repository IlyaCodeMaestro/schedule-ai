"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
import { Plus, Search, Filter, Edit, Trash2, Users, BookOpen, Clock, AlertTriangle } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

interface ClassSubject {
  subject: string
  hoursPerWeek: number
  teacher?: string
}

interface ClassGroup {
  id: number
  name: string
  grade: number
  studentsCount: number
  subjects: ClassSubject[]
  constraints: {
    maxLessonsPerDay: number
    maxConsecutiveLessons: number
    preferredStartTime: string
    preferredEndTime: string
    breakDuration: number
  }
  status: "active" | "inactive"
  classTeacher: string
}

const mockClasses: ClassGroup[] = [
  {
    id: 1,
    name: "8А",
    grade: 8,
    studentsCount: 28,
    subjects: [
      { subject: "Математика", hoursPerWeek: 5, teacher: "Иванова М.П." },
      { subject: "Русский язык", hoursPerWeek: 4, teacher: "Сидорова Е.А." },
      { subject: "Физика", hoursPerWeek: 3, teacher: "Петров А.И." },
      { subject: "История", hoursPerWeek: 2, teacher: "Козлов Д.С." },
      { subject: "География", hoursPerWeek: 2 },
      { subject: "Биология", hoursPerWeek: 2 },
      { subject: "Английский язык", hoursPerWeek: 3 },
      { subject: "Физкультура", hoursPerWeek: 3 },
    ],
    constraints: {
      maxLessonsPerDay: 7,
      maxConsecutiveLessons: 6,
      preferredStartTime: "08:30",
      preferredEndTime: "15:00",
      breakDuration: 15,
    },
    status: "active",
    classTeacher: "Иванова М.П.",
  },
  {
    id: 2,
    name: "9Б",
    grade: 9,
    studentsCount: 25,
    subjects: [
      { subject: "Математика", hoursPerWeek: 6, teacher: "Иванова М.П." },
      { subject: "Русский язык", hoursPerWeek: 3, teacher: "Сидорова Е.А." },
      { subject: "Физика", hoursPerWeek: 3, teacher: "Петров А.И." },
      { subject: "Химия", hoursPerWeek: 2 },
      { subject: "История", hoursPerWeek: 3, teacher: "Козлов Д.С." },
      { subject: "География", hoursPerWeek: 2 },
      { subject: "Биология", hoursPerWeek: 2 },
      { subject: "Английский язык", hoursPerWeek: 3 },
      { subject: "Физкультура", hoursPerWeek: 3 },
    ],
    constraints: {
      maxLessonsPerDay: 8,
      maxConsecutiveLessons: 6,
      preferredStartTime: "08:30",
      preferredEndTime: "16:00",
      breakDuration: 15,
    },
    status: "active",
    classTeacher: "Петров А.И.",
  },
  {
    id: 3,
    name: "10А",
    grade: 10,
    studentsCount: 22,
    subjects: [
      { subject: "Математика", hoursPerWeek: 6, teacher: "Иванова М.П." },
      { subject: "Русский язык", hoursPerWeek: 3, teacher: "Сидорова Е.А." },
      { subject: "Физика", hoursPerWeek: 4, teacher: "Петров А.И." },
      { subject: "Химия", hoursPerWeek: 3 },
      { subject: "История", hoursPerWeek: 2, teacher: "Козлов Д.С." },
      { subject: "Биология", hoursPerWeek: 3 },
      { subject: "Английский язык", hoursPerWeek: 3 },
      { subject: "Физкультура", hoursPerWeek: 3 },
    ],
    constraints: {
      maxLessonsPerDay: 8,
      maxConsecutiveLessons: 7,
      preferredStartTime: "08:30",
      preferredEndTime: "16:30",
      breakDuration: 15,
    },
    status: "active",
    classTeacher: "Сидорова Е.А.",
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
  "Обществознание",
  "ОБЖ",
]

const teachers = ["Иванова М.П.", "Петров А.И.", "Сидорова Е.А.", "Козлов Д.С.", "Смирнова О.В.", "Николаев В.А."]

export default function ClassesPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [classes, setClasses] = useState<ClassGroup[]>(mockClasses)
  const [filteredClasses, setFilteredClasses] = useState<ClassGroup[]>(mockClasses)
  const [searchTerm, setSearchTerm] = useState("")
  const [gradeFilter, setGradeFilter] = useState("1")
  const [statusFilter, setStatusFilter] = useState("active")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<ClassGroup | null>(null)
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
    let filtered = classes

    if (searchTerm) {
      filtered = filtered.filter(
        (classGroup) =>
          classGroup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          classGroup.classTeacher.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (gradeFilter !== "all") {
      filtered = filtered.filter((classGroup) => classGroup.grade.toString() === gradeFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((classGroup) => classGroup.status === statusFilter)
    }

    setFilteredClasses(filtered)
  }, [classes, searchTerm, gradeFilter, statusFilter])

  const handleAddClass = (classData: Partial<ClassGroup>) => {
    const newClass: ClassGroup = {
      id: Math.max(...classes.map((c) => c.id)) + 1,
      ...classData,
      status: "active",
    } as ClassGroup

    setClasses([...classes, newClass])
    setIsAddDialogOpen(false)
    toast({
      title: "Группа добавлена",
      description: `${newClass.name} успешно добавлена в систему.`,
    })
  }

  const handleEditClass = (classData: Partial<ClassGroup>) => {
    if (!editingClass) return

    const updatedClass: ClassGroup = {
      ...editingClass,
      ...classData,
    } as ClassGroup

    setClasses(classes.map((c) => (c.id === editingClass.id ? updatedClass : c)))
    setEditingClass(null)
    toast({
      title: "Группа обновлена",
      description: `Данные ${updatedClass.name} успешно обновлены.`,
    })
  }

  const handleDeleteClass = (id: number) => {
    const classGroup = classes.find((c) => c.id === id)
    setClasses(classes.filter((c) => c.id !== id))
    toast({
      title: "Группа удалена",
      description: `${classGroup?.name} удалена из системы.`,
      variant: "destructive",
    })
  }

  const getTotalHours = (subjects: ClassSubject[]) => {
    return subjects.reduce((total, subject) => total + subject.hoursPerWeek, 0)
  }

  const getUnassignedSubjects = (subjects: ClassSubject[]) => {
    return subjects.filter((subject) => !subject.teacher).length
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
              <h1 className="text-3xl font-bold text-balance">Управление группами</h1>
              <p className="text-muted-foreground">Организуйте группы, предметы и учебные ограничения</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить группу
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Добавить новую группу</DialogTitle>
                  <DialogDescription>Создайте новую группу с предметами и ограничениями</DialogDescription>
                </DialogHeader>
                <ClassForm onSubmit={handleAddClass} />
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
                      placeholder="Поиск по названию группы или куратору..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={gradeFilter} onValueChange={setGradeFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Курс" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все курсы</SelectItem>
                    {Array.from({ length: 4 }, (_, i) => i + 1).map((grade) => (
                      <SelectItem key={grade} value={grade.toString()}>
                        {grade} курс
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

          {/* Classes Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredClasses.map((classGroup) => (
              <Card key={classGroup.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        {classGroup.name}
                      </CardTitle>
                      <CardDescription>{classGroup.grade} курс</CardDescription>
                    </div>
                    <Badge
                      variant={classGroup.status === "active" ? "default" : "secondary"}
                      className={
                        classGroup.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : ""
                      }
                    >
                      {classGroup.status === "active" ? "Активен" : "Неактивен"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Class Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{classGroup.studentsCount} студентов</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{getTotalHours(classGroup.subjects)} ч/нед</span>
                    </div>
                  </div>

                  {/* Class Teacher */}
                  <div>
                    <p className="text-sm font-medium">Куратор группы:</p>
                    <p className="text-sm text-muted-foreground">{classGroup.classTeacher}</p>
                  </div>

                  {/* Subjects Preview */}
                  <div>
                    <p className="text-sm font-medium mb-2">Предметы ({classGroup.subjects.length}):</p>
                    <div className="flex flex-wrap gap-1">
                      {classGroup.subjects.slice(0, 4).map((subject, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {subject.subject} ({subject.hoursPerWeek}ч)
                        </Badge>
                      ))}
                      {classGroup.subjects.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{classGroup.subjects.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Warnings */}
                  {getUnassignedSubjects(classGroup.subjects) > 0 && (
                    <div className="flex items-center gap-2 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="text-sm text-orange-800 dark:text-orange-200">
                        {getUnassignedSubjects(classGroup.subjects)} предметов без преподавателя
                      </span>
                    </div>
                  )}

                  {/* Constraints Preview */}
                  <div>
                    <p className="text-sm font-medium mb-1">Ограничения:</p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Макс. пар в день: {classGroup.constraints.maxLessonsPerDay}</p>
                      <p>Макс. пар подряд: {classGroup.constraints.maxConsecutiveLessons}</p>
                      <p>
                        Время: {classGroup.constraints.preferredStartTime} - {classGroup.constraints.preferredEndTime}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-2 pt-2 border-t">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setEditingClass(classGroup)}>
                          <Edit className="h-4 w-4 mr-1" />
                          Изменить
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Редактировать группу</DialogTitle>
                          <DialogDescription>Изменить информацию о группе</DialogDescription>
                        </DialogHeader>
                        <ClassForm
                          classData={editingClass}
                          onSubmit={handleEditClass}
                          onCancel={() => setEditingClass(null)}
                        />
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteClass(classGroup.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Удалить
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredClasses.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Группы не найдены</h3>
                <p className="text-muted-foreground mb-4">
                  Попробуйте изменить параметры поиска или добавьте новую группу
                </p>
                <Button
                  onClick={() => setIsAddDialogOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить группу
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

function ClassForm({
  classData,
  onSubmit,
  onCancel,
}: {
  classData?: ClassGroup | null
  onSubmit: (classData: Partial<ClassGroup>) => void
  onCancel?: () => void
}) {
  const [formData, setFormData] = useState<Partial<ClassGroup>>(
    classData || {
      name: "",
      grade: 1,
      studentsCount: 25,
      subjects: [],
      constraints: {
        maxLessonsPerDay: 7,
        maxConsecutiveLessons: 6,
        preferredStartTime: "08:30",
        preferredEndTime: "15:00",
        breakDuration: 15,
      },
      classTeacher: "",
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addSubject = () => {
    setFormData({
      ...formData,
      subjects: [...(formData.subjects || []), { subject: "", hoursPerWeek: 1 }],
    })
  }

  const removeSubject = (index: number) => {
    const newSubjects = [...(formData.subjects || [])]
    newSubjects.splice(index, 1)
    setFormData({ ...formData, subjects: newSubjects })
  }

  const updateSubject = (index: number, field: keyof ClassSubject, value: string | number) => {
    const newSubjects = [...(formData.subjects || [])]
    newSubjects[index] = { ...newSubjects[index], [field]: value }
    setFormData({ ...formData, subjects: newSubjects })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Название группы *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="ИС-21-1"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="grade">Курс *</Label>
          <Select
            value={formData.grade?.toString()}
            onValueChange={(value) => setFormData({ ...formData, grade: Number.parseInt(value) })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Выберите курс" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 4 }, (_, i) => i + 1).map((grade) => (
                <SelectItem key={grade} value={grade.toString()}>
                  {grade} курс
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="studentsCount">Количество студентов *</Label>
          <Input
            id="studentsCount"
            type="number"
            min="1"
            max="40"
            value={formData.studentsCount}
            onChange={(e) => setFormData({ ...formData, studentsCount: Number.parseInt(e.target.value) })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="classTeacher">Куратор группы *</Label>
        <Select
          value={formData.classTeacher}
          onValueChange={(value) => setFormData({ ...formData, classTeacher: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Выберите куратора группы" />
          </SelectTrigger>
          <SelectContent>
            {teachers.map((teacher) => (
              <SelectItem key={teacher} value={teacher}>
                {teacher}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Subjects */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Предметы</Label>
          <Button type="button" variant="outline" size="sm" onClick={addSubject}>
            <Plus className="h-4 w-4 mr-1" />
            Добавить предмет
          </Button>
        </div>
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {formData.subjects?.map((subject, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3 border rounded-lg">
              <Select value={subject.subject} onValueChange={(value) => updateSubject(index, "subject", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Предмет" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subj) => (
                    <SelectItem key={subj} value={subj}>
                      {subj}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                min="1"
                max="10"
                value={subject.hoursPerWeek}
                onChange={(e) => updateSubject(index, "hoursPerWeek", Number.parseInt(e.target.value))}
                placeholder="Часов в неделю"
              />
              <Select
                value={subject.teacher || "unassigned"}
                onValueChange={(value) => updateSubject(index, "teacher", value === "unassigned" ? "" : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Учитель (опционально)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">Не назначен</SelectItem>
                  {teachers.map((teacher) => (
                    <SelectItem key={teacher} value={teacher}>
                      {teacher}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button type="button" variant="ghost" size="sm" onClick={() => removeSubject(index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Constraints */}
      <div className="space-y-4">
        <Label>Ограничения расписания</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="maxLessonsPerDay">Макс. пар в день</Label>
            <Input
              id="maxLessonsPerDay"
              type="number"
              min="1"
              max="10"
              value={formData.constraints?.maxLessonsPerDay}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  constraints: {
                    ...formData.constraints!,
                    maxLessonsPerDay: Number.parseInt(e.target.value),
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="maxConsecutiveLessons">Макс. пар подряд</Label>
            <Input
              id="maxConsecutiveLessons"
              type="number"
              min="1"
              max="10"
              value={formData.constraints?.maxConsecutiveLessons}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  constraints: {
                    ...formData.constraints!,
                    maxConsecutiveLessons: Number.parseInt(e.target.value),
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="breakDuration">Длительность перемены (мин)</Label>
            <Input
              id="breakDuration"
              type="number"
              min="5"
              max="30"
              value={formData.constraints?.breakDuration}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  constraints: {
                    ...formData.constraints!,
                    breakDuration: Number.parseInt(e.target.value),
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredStartTime">Время начала</Label>
            <Input
              id="preferredStartTime"
              type="time"
              value={formData.constraints?.preferredStartTime}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  constraints: {
                    ...formData.constraints!,
                    preferredStartTime: e.target.value,
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredEndTime">Время окончания</Label>
            <Input
              id="preferredEndTime"
              type="time"
              value={formData.constraints?.preferredEndTime}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  constraints: {
                    ...formData.constraints!,
                    preferredEndTime: e.target.value,
                  },
                })
              }
            />
          </div>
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
          {classData ? "Сохранить изменения" : "Добавить группу"}
        </Button>
      </div>
    </form>
  )
}
