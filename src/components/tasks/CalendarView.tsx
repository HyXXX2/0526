import { useState } from 'react'
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
} from 'date-fns'
import { zhTW } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Task, Project } from '@/types'
import { cn } from '@/lib/utils'

interface CalendarViewProps {
  tasks: Task[]
  projects: Project[]
  selectedDate: Date | null
  onSelectDate: (date: Date | null) => void
  getProjectById: (id: string) => Project | undefined
}

export function CalendarView({
  tasks,
  selectedDate,
  onSelectDate,
  getProjectById,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const getTasksForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return tasks.filter((task) => task.dueDate === dateStr)
  }

  const weekDays = ['一', '二', '三', '四', '五', '六', '日']

  const selectedDayTasks = selectedDate ? getTasksForDay(selectedDate) : []

  return (
    <div className="flex gap-6 h-[calc(100vh-12rem)]">
      {/* Calendar Grid */}
      <div className="flex-1 bento-card-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">
            {format(currentMonth, 'yyyy年 M月', { locale: zhTW })}
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => setCurrentMonth(new Date())}
            >
              今天
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Week Header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-medium text-muted-foreground py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const dayTasks = getTasksForDay(day)
            const isCurrentMonth = isSameMonth(day, currentMonth)
            const isToday = isSameDay(day, new Date())
            const isSelected = selectedDate && isSameDay(day, selectedDate)

            return (
              <button
                key={day.toString()}
                onClick={() => onSelectDate(isSelected ? null : day)}
                className={cn(
                  'relative p-2 h-24 rounded-xl text-left transition-all hover:bg-secondary/50',
                  !isCurrentMonth && 'opacity-30',
                  isSelected && 'bg-primary/10 ring-2 ring-primary',
                  isToday && !isSelected && 'bg-accent/10'
                )}
              >
                <span
                  className={cn(
                    'text-sm font-medium',
                    isToday && 'text-primary'
                  )}
                >
                  {format(day, 'd')}
                </span>
                
                {dayTasks.length > 0 && (
                  <div className="mt-1 space-y-1">
                    {dayTasks.slice(0, 2).map((task) => {
                      const project = getProjectById(task.projectId)
                      return (
                        <div
                          key={task.id}
                          className={cn(
                            'text-xs px-1.5 py-0.5 rounded truncate',
                            task.completed
                              ? 'bg-muted text-muted-foreground line-through'
                              : 'bg-primary/20 text-primary'
                          )}
                          style={{
                            backgroundColor: project ? `${project.color}20` : undefined,
                            color: project ? project.color : undefined,
                          }}
                        >
                          {task.title}
                        </div>
                      )
                    })}
                    {dayTasks.length > 2 && (
                      <span className="text-xs text-muted-foreground">
                        +{dayTasks.length - 2} 更多
                      </span>
                    )}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Day Tasks */}
      <div className="w-80 bento-card-lg">
        <h3 className="font-semibold mb-4">
          {selectedDate
            ? format(selectedDate, 'M月d日 EEEE', { locale: zhTW })
            : '選擇日期查看任務'}
        </h3>

        {selectedDate ? (
          <ScrollArea className="h-[calc(100%-3rem)]">
            {selectedDayTasks.length > 0 ? (
              <div className="space-y-3 pr-4">
                {selectedDayTasks.map((task) => {
                  const project = getProjectById(task.projectId)
                  return (
                    <div
                      key={task.id}
                      className={cn(
                        'p-3 rounded-xl bg-secondary/50 border border-border/50',
                        task.completed && 'opacity-60'
                      )}
                    >
                      <div className="flex items-start gap-2">
                        <div
                          className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: project?.color }}
                        />
                        <div className="min-w-0">
                          <p
                            className={cn(
                              'font-medium text-sm',
                              task.completed && 'line-through text-muted-foreground'
                            )}
                          >
                            {task.title}
                          </p>
                          {task.description && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {task.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">這天沒有任務</p>
            )}
          </ScrollArea>
        ) : (
          <p className="text-muted-foreground text-sm">點擊日曆上的日期來查看當天的任務</p>
        )}
      </div>
    </div>
  )
}
