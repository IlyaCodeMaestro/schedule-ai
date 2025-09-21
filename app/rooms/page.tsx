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
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  MapPin,
  Users,
  Monitor,
  FlaskConical,
  Dumbbell,
  BookOpen,
  Palette,
  Music,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { useToast } from "@/hooks/use-toast"

interface Equipment {
  name: string
  quantity: number
  working: boolean
}

interface Room {
  id: number
  number: string
  name: string
  type: string
  floor: number
  capacity: number
  area: number
  equipment: Equipment[]
  features: string[]
  status: "available" | "occupied" | "maintenance"
  description: string
  responsible: string
}

const mockRooms: Room[] = [
  {
    id: 1,
    number: "101",
    name: "Кабинет математики",
    type: "classroom",
    floor: 1,
    capacity: 30,
    area: 48,
    equipment: [
      { name: "Интерактивная доска", quantity: 1, working: true },
      { name: "Проектор", quantity: 1, working: true },
      { name: "Компьютер", quantity: 1, working: true },
      { name: "Парты", quantity: 15, working: true },
    ],
    features: ["Wi-Fi", "Кондиционер", "Затемнение"],
    status: "available",
    description: "Современный кабинет математики с интерактивным оборудованием",
    responsible: "Иванова М.П.",
  },
  {
    id: 2,
    number: "201",
    name: "Физическая лаборатория",
    type: "laboratory",
    floor: 2,
    capacity: 24,
    area: 56,
    equipment: [
      { name: "Лабораторные столы", quantity: 12, working: true },
      { name: "Вытяжной шкаф", quantity: 2, working: true },
      { name: "Весы электронные", quantity: 6, working: false },
      { name: "Микроскопы", quantity: 8, working: true },
      { name: "Проектор", quantity: 1, working: true },
    ],
    features: ["Вентиляция", "Водоснабжение", "Газ", "Электричество 220В/380В"],
    status: "available",
    description: "Лаборатория для проведения физических экспериментов",
    responsible: "Петров А.И.",
  },
  {
    id: 3,
    number: "301",
    name: "Компьютерный класс",
    type: "computer",
    floor: 3,
    capacity: 28,
    area: 52,
    equipment: [
      { name: "Компьютеры", quantity: 14, working: true },
      { name: "Интерактивная доска", quantity: 1, working: true },
      { name: "Принтер", quantity: 1, working: true },
      { name: "Сканер", quantity: 1, working: false },
      { name: "Сетевое оборудование", quantity: 1, working: true },
    ],
    features: ["Wi-Fi", "Локальная сеть", "Интернет", "Кондиционер"],
    status: "occupied",
    description: "Компьютерный класс для изучения информатики и ИКТ",
    responsible: "Смирнова О.В.",
  },
  {
    id: 4,
    number: "Спортзал",
    name: "Спортивный зал",
    type: "gym",
    floor: 1,
    capacity: 40,
    area: 200,
    equipment: [
      { name: "Баскетбольные кольца", quantity: 2, working: true },
      { name: "Волейбольная сетка", quantity: 1, working: true },
      { name: "Гимнастические маты", quantity: 20, working: true },
      { name: "Мячи баскетбольные", quantity: 15, working: true },
      { name: "Мячи волейбольные", quantity: 10, working: true },
    ],
    features: ["Раздевалки", "Душевые", "Вентиляция", "Звукоизоляция"],
    status: "available",
    description: "Большой спортивный зал для занятий физкультурой",
    responsible: "Николаев В.А.",
  },
  {
    id: 5,
    number: "102",
    name: "Кабинет химии",
    type: "laboratory",
    floor: 1,
    capacity: 26,
    area: 50,
    equipment: [
      { name: "Лабораторные столы", quantity: 13, working: true },
      { name: "Вытяжной шкаф", quantity: 1, working: false },
      { name: "Химические реактивы", quantity: 1, working: true },
      { name: "Весы аналитические", quantity: 2, working: true },
    ],
    features: ["Вентиляция", "Водоснабжение", "Газ", "Аварийный душ"],
    status: "maintenance",
    description: "Химическая лаборатория (на ремонте вытяжки)",
    responsible: "Козлова Л.И.",
  },
]

const roomTypes = [
  { value: "classroom", label: "Учебный класс", icon: BookOpen },
  { value: "laboratory", label: "Лаборатория", icon: FlaskConical },
  { value: "computer", label: "Компьютерный класс", icon: Monitor },
  { value: "gym", label: "Спортзал", icon: Dumbbell },
  { value: "art", label: "Кабинет ИЗО", icon: Palette },
  { value: "music", label: "Музыкальный класс", icon: Music },
  { value: "library", label: "Библиотека", icon: BookOpen },
]

const commonEquipment = [
  "Интерактивная доска",
  "Проектор",
  "Компьютер",
  "Принтер",
  "Парты",
  "Стулья",
  "Доска меловая",
  "Экран",
  "Колонки",
  "Микрофон",
]

const commonFeatures = [
  "Wi-Fi",
  "Кондиционер",
  "Вентиляция",
  "Затемнение",
  "Звукоизоляция",
  "Водоснабжение",
  "Газ",
  "Электричество 220В",
  "Электричество 380В",
]

export default function RoomsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [rooms, setRooms] = useState<Room[]>(mockRooms)
  const [filteredRooms, setFilteredRooms] = useState<Room[]>(mockRooms)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [floorFilter, setFloorFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)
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
    let filtered = rooms

    if (searchTerm) {
      filtered = filtered.filter(
        (room) =>
          room.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
          room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          room.responsible.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((room) => room.type === typeFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((room) => room.status === statusFilter)
    }

    if (floorFilter !== "all") {
      filtered = filtered.filter((room) => room.floor.toString() === floorFilter)
    }

    setFilteredRooms(filtered)
  }, [rooms, searchTerm, typeFilter, statusFilter, floorFilter])

  const handleAddRoom = (roomData: Partial<Room>) => {
    const newRoom: Room = {
      id: Math.max(...rooms.map((r) => r.id)) + 1,
      ...roomData,
      status: "available",
    } as Room

    setRooms([...rooms, newRoom])
    setIsAddDialogOpen(false)
    toast({
      title: "Кабинет добавлен",
      description: `${newRoom.name} успешно добавлен в систему.`,
    })
  }

  const handleEditRoom = (roomData: Partial<Room>) => {
    if (!editingRoom) return

    const updatedRoom: Room = {
      ...editingRoom,
      ...roomData,
    } as Room

    setRooms(rooms.map((r) => (r.id === editingRoom.id ? updatedRoom : r)))
    setEditingRoom(null)
    toast({
      title: "Кабинет обновлен",
      description: `Данные ${updatedRoom.name} успешно обновлены.`,
    })
  }

  const handleDeleteRoom = (id: number) => {
    const room = rooms.find((r) => r.id === id)
    setRooms(rooms.filter((r) => r.id !== id))
    toast({
      title: "Кабинет удален",
      description: `${room?.name} удален из системы.`,
      variant: "destructive",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "occupied":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "maintenance":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return ""
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "available":
        return "Свободен"
      case "occupied":
        return "Занят"
      case "maintenance":
        return "Ремонт"
      default:
        return status
    }
  }

  const getRoomTypeIcon = (type: string) => {
    const roomType = roomTypes.find((rt) => rt.value === type)
    return roomType?.icon || MapPin
  }

  const getRoomTypeLabel = (type: string) => {
    const roomType = roomTypes.find((rt) => rt.value === type)
    return roomType?.label || type
  }

  const getBrokenEquipment = (equipment: Equipment[]) => {
    return equipment.filter((eq) => !eq.working).length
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
              <h1 className="text-3xl font-bold text-balance">Управление кабинетами</h1>
              <p className="text-muted-foreground">Управляйте кабинетами, оборудованием и их доступностью</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить кабинет
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Добавить новый кабинет</DialogTitle>
                  <DialogDescription>Создайте новый кабинет с оборудованием и характеристиками</DialogDescription>
                </DialogHeader>
                <RoomForm onSubmit={handleAddRoom} />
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
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Поиск по номеру, названию или ответственному..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full lg:w-48">
                    <SelectValue placeholder="Тип кабинета" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все типы</SelectItem>
                    {roomTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-48">
                    <SelectValue placeholder="Статус" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все статусы</SelectItem>
                    <SelectItem value="available">Свободен</SelectItem>
                    <SelectItem value="occupied">Занят</SelectItem>
                    <SelectItem value="maintenance">Ремонт</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={floorFilter} onValueChange={setFloorFilter}>
                  <SelectTrigger className="w-full lg:w-32">
                    <SelectValue placeholder="Этаж" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все этажи</SelectItem>
                    {Array.from({ length: 4 }, (_, i) => i + 1).map((floor) => (
                      <SelectItem key={floor} value={floor.toString()}>
                        {floor} этаж
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredRooms.map((room) => {
              const RoomIcon = getRoomTypeIcon(room.type)
              const brokenEquipment = getBrokenEquipment(room.equipment)

              return (
                <Card key={room.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                          <RoomIcon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{room.number}</CardTitle>
                          <CardDescription>{room.name}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className={getStatusColor(room.status)}>
                        {getStatusLabel(room.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Room Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{room.floor} этаж</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{room.capacity} мест</span>
                      </div>
                    </div>

                    <div className="text-sm">
                      <p className="font-medium">Тип:</p>
                      <p className="text-muted-foreground">{getRoomTypeLabel(room.type)}</p>
                    </div>

                    <div className="text-sm">
                      <p className="font-medium">Площадь:</p>
                      <p className="text-muted-foreground">{room.area} м²</p>
                    </div>

                    {/* Equipment Preview */}
                    <div>
                      <p className="text-sm font-medium mb-2">
                        Оборудование ({room.equipment.length}):
                        {brokenEquipment > 0 && (
                          <Badge variant="destructive" className="ml-2 text-xs">
                            {brokenEquipment} неисправно
                          </Badge>
                        )}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {room.equipment.slice(0, 3).map((equipment, index) => (
                          <Badge
                            key={index}
                            variant={equipment.working ? "outline" : "destructive"}
                            className="text-xs"
                          >
                            {equipment.name} ({equipment.quantity})
                          </Badge>
                        ))}
                        {room.equipment.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{room.equipment.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Features Preview */}
                    {room.features.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Особенности:</p>
                        <div className="flex flex-wrap gap-1">
                          {room.features.slice(0, 3).map((feature, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {room.features.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{room.features.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Responsible */}
                    <div className="text-sm">
                      <p className="font-medium">Ответственный:</p>
                      <p className="text-muted-foreground">{room.responsible}</p>
                    </div>

                    {/* Description */}
                    {room.description && (
                      <div className="text-sm">
                        <p className="font-medium">Описание:</p>
                        <p className="text-muted-foreground text-xs">{room.description}</p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-2 pt-2 border-t">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setEditingRoom(room)}>
                            <Edit className="h-4 w-4 mr-1" />
                            Изменить
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Редактировать кабинет</DialogTitle>
                            <DialogDescription>Изменить информацию о кабинете</DialogDescription>
                          </DialogHeader>
                          <RoomForm
                            roomData={editingRoom}
                            onSubmit={handleEditRoom}
                            onCancel={() => setEditingRoom(null)}
                          />
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteRoom(room.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Удалить
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredRooms.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Кабинеты не найдены</h3>
                <p className="text-muted-foreground mb-4">
                  Попробуйте изменить параметры поиска или добавьте новый кабинет
                </p>
                <Button
                  onClick={() => setIsAddDialogOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить кабинет
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

function RoomForm({
  roomData,
  onSubmit,
  onCancel,
}: {
  roomData?: Room | null
  onSubmit: (roomData: Partial<Room>) => void
  onCancel?: () => void
}) {
  const [formData, setFormData] = useState<Partial<Room>>(
    roomData || {
      number: "",
      name: "",
      type: "classroom",
      floor: 1,
      capacity: 30,
      area: 48,
      equipment: [],
      features: [],
      description: "",
      responsible: "",
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addEquipment = () => {
    setFormData({
      ...formData,
      equipment: [...(formData.equipment || []), { name: "", quantity: 1, working: true }],
    })
  }

  const removeEquipment = (index: number) => {
    const newEquipment = [...(formData.equipment || [])]
    newEquipment.splice(index, 1)
    setFormData({ ...formData, equipment: newEquipment })
  }

  const updateEquipment = (index: number, field: keyof Equipment, value: string | number | boolean) => {
    const newEquipment = [...(formData.equipment || [])]
    newEquipment[index] = { ...newEquipment[index], [field]: value }
    setFormData({ ...formData, equipment: newEquipment })
  }

  const toggleFeature = (feature: string) => {
    const currentFeatures = formData.features || []
    const newFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter((f) => f !== feature)
      : [...currentFeatures, feature]
    setFormData({ ...formData, features: newFeatures })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="number">Номер кабинета *</Label>
          <Input
            id="number"
            value={formData.number}
            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            placeholder="101"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">Название *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Кабинет математики"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Тип кабинета *</Label>
          <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите тип" />
            </SelectTrigger>
            <SelectContent>
              {roomTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="floor">Этаж *</Label>
          <Select
            value={formData.floor?.toString()}
            onValueChange={(value) => setFormData({ ...formData, floor: Number.parseInt(value) })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Выберите этаж" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 4 }, (_, i) => i + 1).map((floor) => (
                <SelectItem key={floor} value={floor.toString()}>
                  {floor} этаж
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="capacity">Вместимость *</Label>
          <Input
            id="capacity"
            type="number"
            min="1"
            max="100"
            value={formData.capacity}
            onChange={(e) => setFormData({ ...formData, capacity: Number.parseInt(e.target.value) })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="area">Площадь (м²)</Label>
          <Input
            id="area"
            type="number"
            min="1"
            max="500"
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: Number.parseInt(e.target.value) })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="responsible">Ответственный *</Label>
        <Input
          id="responsible"
          value={formData.responsible}
          onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
          placeholder="Иванова М.П."
          required
        />
      </div>

      {/* Equipment */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Оборудование</Label>
          <Button type="button" variant="outline" size="sm" onClick={addEquipment}>
            <Plus className="h-4 w-4 mr-1" />
            Добавить оборудование
          </Button>
        </div>
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {formData.equipment?.map((equipment, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-3 p-3 border rounded-lg">
              <div className="md:col-span-2">
                <Select value={equipment.name} onValueChange={(value) => updateEquipment(index, "name", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Оборудование" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonEquipment.map((eq) => (
                      <SelectItem key={eq} value={eq}>
                        {eq}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Input
                type="number"
                min="1"
                max="100"
                value={equipment.quantity}
                onChange={(e) => updateEquipment(index, "quantity", Number.parseInt(e.target.value))}
                placeholder="Количество"
              />
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`working-${index}`}
                  checked={equipment.working}
                  onCheckedChange={(checked) => updateEquipment(index, "working", checked as boolean)}
                />
                <Label htmlFor={`working-${index}`} className="text-sm">
                  Исправно
                </Label>
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => removeEquipment(index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <Label>Особенности кабинета</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {commonFeatures.map((feature) => (
            <div key={feature} className="flex items-center space-x-2">
              <Checkbox
                id={feature}
                checked={formData.features?.includes(feature)}
                onCheckedChange={() => toggleFeature(feature)}
              />
              <Label htmlFor={feature} className="text-sm font-normal">
                {feature}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Описание</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Дополнительная информация о кабинете..."
          rows={3}
        />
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
          {roomData ? "Сохранить изменения" : "Добавить кабинет"}
        </Button>
      </div>
    </form>
  )
}
