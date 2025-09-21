"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/lib/language-context"
import type { Language } from "@/lib/i18n"

const languages = [
  { code: "ru" as Language, name: "Русский", flag: "🇷🇺" },
  { code: "kk" as Language, name: "Қазақша", flag: "🇰🇿" },
  { code: "en" as Language, name: "English", flag: "🇺🇸" },
]

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <Select value={language} onValueChange={setLanguage}>
      <SelectTrigger className="w-32">
        <SelectValue>
          <div className="flex items-center gap-2">
            <span>{languages.find((l) => l.code === language)?.flag}</span>
            <span className="text-sm">{languages.find((l) => l.code === language)?.code.toUpperCase()}</span>
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code}>
            <div className="flex items-center gap-2">
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
