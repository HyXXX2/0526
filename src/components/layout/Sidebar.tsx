import {
  Inbox,
  Briefcase,
  User,
  BookOpen,
  Plus,
  FolderKanban,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import type { TaskStore } from '@/store/useTaskStore'

interface SidebarProps {
  store: TaskStore
}

const iconMap: Record<string, React.ElementType> = {
  inbox: Inbox,
  briefcase: Briefcase,
  user: User,
  book: BookOpen,
}

export function Sidebar({ store }: SidebarProps) {
  const { projects, activeProjectId, setActiveProjectId, taskStats, tasks } = store

  const getTaskCountForProject = (projectId: string) =>
    tasks.filter((t) => t.projectId === projectId && !t.completed).length

  const completionRate = taskStats.total > 0
    ? Math.round((taskStats.completed / taskStats.total) * 100)
    : 0

  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
            <FolderKanban className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-semibold text-sidebar-foreground">TaskFlow</h1>
            <p className="text-xs text-muted-foreground">任務管理系統</p>
          </div>
        </div>
      </div>

      {/* Stats Card */}
      <div className="p-4">
        <div className="bento-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">完成進度</span>
            <span className="text-sm font-medium text-primary">{completionRate}%</span>
          </div>
          <Progress value={completionRate} className="h-2" />
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-warning">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-sm font-medium">{taskStats.dueToday}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">今日</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-destructive">
                <AlertCircle className="w-3.5 h-3.5" />
                <span className="text-sm font-medium">{taskStats.overdue}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">逾期</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-success">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="text-sm font-medium">{taskStats.completed}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">完成</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3">
        <div className="space-y-1">
          <Button
            variant={activeProjectId === null ? 'secondary' : 'ghost'}
            className="w-full justify-start gap-3 h-10"
            onClick={() => setActiveProjectId(null)}
          >
            <div className="w-6 h-6 rounded-lg bg-accent flex items-center justify-center">
              <Calendar className="w-4 h-4 text-accent-foreground" />
            </div>
            <span className="flex-1 text-left">所有任務</span>
            <span className="text-xs text-muted-foreground">
              {tasks.filter((t) => !t.completed).length}
            </span>
          </Button>

          <div className="py-3">
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                專案
              </span>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>

            {projects.map((project) => {
              const Icon = iconMap[project.icon] || Inbox
              const count = getTaskCountForProject(project.id)
              
              return (
                <Button
                  key={project.id}
                  variant={activeProjectId === project.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start gap-3 h-10"
                  onClick={() => setActiveProjectId(project.id)}
                >
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${project.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: project.color }} />
                  </div>
                  <span className="flex-1 text-left">{project.name}</span>
                  {count > 0 && (
                    <span className="text-xs text-muted-foreground">{count}</span>
                  )}
                </Button>
              )
            })}
          </div>
        </div>
      </ScrollArea>

      {/* User Profile */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-sm font-medium text-primary-foreground">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">使用者</p>
            <p className="text-xs text-muted-foreground truncate">user@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
