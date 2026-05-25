import { ClipboardList } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { TaskItem } from './TaskItem'
import type { Task, Project } from '@/types'

interface TaskListProps {
  tasks: Task[]
  projects: Project[]
  onToggle: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  getProjectById: (id: string) => Project | undefined
}

export function TaskList({
  tasks,
  projects,
  onToggle,
  onEdit,
  onDelete,
  getProjectById,
}: TaskListProps) {
  const incompleteTasks = tasks.filter((t) => !t.completed)
  const completedTasks = tasks.filter((t) => t.completed)

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] text-center">
        <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mb-4">
          <ClipboardList className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">沒有任務</h3>
        <p className="text-muted-foreground max-w-[300px]">
          點擊右上角的「新增任務」按鈕來建立您的第一個任務
        </p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-[calc(100vh-12rem)]">
      <div className="space-y-6 pr-4">
        {/* Incomplete Tasks */}
        {incompleteTasks.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-primary/20 flex items-center justify-center text-xs text-primary">
                {incompleteTasks.length}
              </span>
              待完成
            </h3>
            <div className="space-y-3">
              {incompleteTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={getProjectById(task.projectId)}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-success/20 flex items-center justify-center text-xs text-success">
                {completedTasks.length}
              </span>
              已完成
            </h3>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={getProjectById(task.projectId)}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  )
}
