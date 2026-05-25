import {
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Target,
  Zap,
} from 'lucide-react'
import type { TaskStore } from '@/store/useTaskStore'
import { cn } from '@/lib/utils'

interface StatsBentoProps {
  store: TaskStore
}

export function StatsBento({ store }: StatsBentoProps) {
  const { taskStats, tasks } = store

  const completionRate = taskStats.total > 0
    ? Math.round((taskStats.completed / taskStats.total) * 100)
    : 0

  const thisWeekTasks = tasks.filter((t) => {
    if (!t.dueDate) return false
    const dueDate = new Date(t.dueDate)
    const today = new Date()
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
    return dueDate >= today && dueDate <= weekFromNow && !t.completed
  }).length

  const stats = [
    {
      label: '總任務數',
      value: taskStats.total,
      icon: Target,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: '已完成',
      value: taskStats.completed,
      icon: CheckCircle2,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: '今日到期',
      value: taskStats.dueToday,
      icon: Clock,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: '已逾期',
      value: taskStats.overdue,
      icon: AlertTriangle,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div key={stat.label} className="bento-card flex items-center gap-4">
          <div className={cn('p-3 rounded-xl', stat.bg)}>
            <stat.icon className={cn('w-5 h-5', stat.color)} />
          </div>
          <div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}

      {/* Progress Card - Spans 2 columns on larger screens */}
      <div className="bento-card col-span-2 lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/10">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="font-medium">完成率</p>
              <p className="text-sm text-muted-foreground">本週進度</p>
            </div>
          </div>
          <span className="text-3xl font-bold text-primary">{completionRate}%</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* This Week Card */}
      <div className="bento-card col-span-2 lg:col-span-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-chart-3/10">
              <Zap className="w-5 h-5 text-chart-3" />
            </div>
            <div>
              <p className="font-medium">本週待辦</p>
              <p className="text-sm text-muted-foreground">未來7天內到期</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold">{thisWeekTasks}</span>
            <p className="text-sm text-muted-foreground">個任務</p>
          </div>
        </div>
      </div>
    </div>
  )
}
