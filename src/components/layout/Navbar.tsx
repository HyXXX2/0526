import { Search, Plus, LayoutList, CalendarDays, LayoutGrid, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { TaskStore } from '@/store/useTaskStore'

interface NavbarProps {
  store: TaskStore
  onAddTask: () => void
}

export function Navbar({ store, onAddTask }: NavbarProps) {
  const { searchQuery, setSearchQuery, viewMode, setViewMode, activeProjectId, projects } = store

  const activeProject = activeProjectId
    ? projects.find((p) => p.id === activeProjectId)
    : null

  return (
    <nav className="h-16 bg-card/50 backdrop-blur-sm border-b border-border flex items-center justify-between px-6">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {activeProject ? activeProject.name : '所有任務'}
          </h2>
          <p className="text-sm text-muted-foreground">
            管理您的任務與專案
          </p>
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋任務..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50 focus:bg-secondary"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* View Mode Toggle */}
        <div className="flex items-center bg-secondary/50 rounded-lg p-1">
          <Button
            variant={viewMode === 'list' ? 'secondary' : 'ghost'}
            size="icon"
            className="h-8 w-8"
            onClick={() => setViewMode('list')}
          >
            <LayoutList className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'calendar' ? 'secondary' : 'ghost'}
            size="icon"
            className="h-8 w-8"
            onClick={() => setViewMode('calendar')}
          >
            <CalendarDays className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'board' ? 'secondary' : 'ghost'}
            size="icon"
            className="h-8 w-8"
            onClick={() => setViewMode('board')}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
        </div>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </Button>

        <Button onClick={onAddTask} className="gap-2">
          <Plus className="w-4 h-4" />
          新增任務
        </Button>
      </div>
    </nav>
  )
}
