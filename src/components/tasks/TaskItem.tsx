import { format } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import {
  MoreHorizontal,
  Calendar as CalendarIcon,
  Pencil,
  Trash2,
  Flag,
} from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { Task, Project } from '@/types'
import { cn } from '@/lib/utils'

interface TaskItemProps {
  task: Task
  project?: Project
  onToggle: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

const priorityColors = {
  low: 'bg-muted-foreground/20 text-muted-foreground',
  medium: 'bg-warning/20 text-warning',
  high: 'bg-destructive/20 text-destructive',
}

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高',
}

export function TaskItem({ task, project, onToggle, onEdit, onDelete }: TaskItemProps) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed
  const isToday = task.dueDate === new Date().toISOString().split('T')[0]

  return (
    <div
      className={cn(
        'bento-card group flex items-start gap-4 transition-all',
        task.completed && 'opacity-60'
      )}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        className="mt-1 h-5 w-5 rounded-full border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={cn(
              'font-medium leading-tight',
              task.completed && 'line-through text-muted-foreground'
            )}
          >
            {task.title}
          </h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Pencil className="w-4 h-4 mr-2" />
                編輯
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(task.id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                刪除
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {task.description && (
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {project && (
            <Badge variant="secondary" className="gap-1.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              {project.name}
            </Badge>
          )}

          <Badge className={cn('gap-1', priorityColors[task.priority])}>
            <Flag className="w-3 h-3" />
            {priorityLabels[task.priority]}
          </Badge>

          {task.dueDate && (
            <Badge
              variant="secondary"
              className={cn(
                'gap-1.5',
                isOverdue && 'bg-destructive/20 text-destructive',
                isToday && !isOverdue && 'bg-warning/20 text-warning'
              )}
            >
              <CalendarIcon className="w-3 h-3" />
              {format(new Date(task.dueDate), 'M月d日', { locale: zhTW })}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}
