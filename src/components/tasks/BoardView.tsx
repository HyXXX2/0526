import { Flag, Calendar as CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Checkbox } from '@/components/ui/checkbox'
import type { Task, Project } from '@/types'
import { cn } from '@/lib/utils'

interface BoardViewProps {
  tasks: Task[]
  projects: Project[]
  onToggle: (id: string) => void
  getProjectById: (id: string) => Project | undefined
}

const priorityConfig = {
  high: { label: '高優先級', color: 'text-destructive', bg: 'bg-destructive/10' },
  medium: { label: '中優先級', color: 'text-warning', bg: 'bg-warning/10' },
  low: { label: '低優先級', color: 'text-muted-foreground', bg: 'bg-muted' },
}

export function BoardView({ tasks, onToggle, getProjectById }: BoardViewProps) {
  const columns = [
    { key: 'high' as const, tasks: tasks.filter((t) => t.priority === 'high' && !t.completed) },
    { key: 'medium' as const, tasks: tasks.filter((t) => t.priority === 'medium' && !t.completed) },
    { key: 'low' as const, tasks: tasks.filter((t) => t.priority === 'low' && !t.completed) },
  ]

  const completedTasks = tasks.filter((t) => t.completed)

  return (
    <div className="flex gap-4 h-[calc(100vh-12rem)] overflow-x-auto pb-4">
      {columns.map((column) => {
        const config = priorityConfig[column.key]
        return (
          <div
            key={column.key}
            className="w-80 shrink-0 bento-card-lg flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={cn('p-2 rounded-lg', config.bg)}>
                <Flag className={cn('w-4 h-4', config.color)} />
              </div>
              <div>
                <h3 className="font-semibold">{config.label}</h3>
                <p className="text-xs text-muted-foreground">{column.tasks.length} 個任務</p>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-3 pr-4">
                {column.tasks.map((task) => {
                  const project = getProjectById(task.projectId)
                  return (
                    <div
                      key={task.id}
                      className="p-3 rounded-xl bg-secondary/30 border border-border/30 hover:border-border/60 transition-all group"
                    >
                      <div className="flex items-start gap-3">
                        <Checkbox
                          checked={task.completed}
                          onCheckedChange={() => onToggle(task.id)}
                          className="mt-0.5 h-5 w-5 rounded-full"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{task.title}</p>
                          {task.description && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {task.description}
                            </p>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            {project && (
                              <span
                                className="text-xs px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: `${project.color}20`,
                                  color: project.color,
                                }}
                              >
                                {project.name}
                              </span>
                            )}
                            {task.dueDate && (
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <CalendarIcon className="w-3 h-3" />
                                {format(new Date(task.dueDate), 'M/d', { locale: zhTW })}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {column.tasks.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    沒有{config.label}任務
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        )
      })}

      {/* Completed Column */}
      <div className="w-80 shrink-0 bento-card-lg flex flex-col opacity-70">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-success/10">
            <Flag className="w-4 h-4 text-success" />
          </div>
          <div>
            <h3 className="font-semibold">已完成</h3>
            <p className="text-xs text-muted-foreground">{completedTasks.length} 個任務</p>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="space-y-3 pr-4">
            {completedTasks.map((task) => {
              const project = getProjectById(task.projectId)
              return (
                <div
                  key={task.id}
                  className="p-3 rounded-xl bg-secondary/20 border border-border/20"
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => onToggle(task.id)}
                      className="mt-0.5 h-5 w-5 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-through text-muted-foreground">
                        {task.title}
                      </p>
                      {project && (
                        <span
                          className="text-xs px-2 py-0.5 rounded-full mt-2 inline-block"
                          style={{
                            backgroundColor: `${project.color}10`,
                            color: project.color,
                          }}
                        >
                          {project.name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
