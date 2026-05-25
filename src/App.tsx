import { useState } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { Navbar } from '@/components/layout/Navbar'
import { StatsBento } from '@/components/dashboard/StatsBento'
import { TaskList } from '@/components/tasks/TaskList'
import { TaskDialog } from '@/components/tasks/TaskDialog'
import { CalendarView } from '@/components/tasks/CalendarView'
import { BoardView } from '@/components/tasks/BoardView'
import { useTaskStore } from '@/store/useTaskStore'
import type { Task } from '@/types'

function App() {
  const store = useTaskStore()
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const handleAddTask = () => {
    setEditingTask(null)
    setIsTaskDialogOpen(true)
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setIsTaskDialogOpen(true)
  }

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    store.addTask(taskData)
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar store={store} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar store={store} onAddTask={handleAddTask} />

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {/* Stats Bento Grid */}
          <StatsBento store={store} />

          {/* Main Content based on view mode */}
          {store.viewMode === 'list' && (
            <div className="bento-card-lg">
              <TaskList
                tasks={store.filteredTasks}
                projects={store.projects}
                onToggle={store.toggleTaskComplete}
                onEdit={handleEditTask}
                onDelete={store.deleteTask}
                getProjectById={store.getProjectById}
              />
            </div>
          )}

          {store.viewMode === 'calendar' && (
            <CalendarView
              tasks={store.tasks}
              projects={store.projects}
              selectedDate={store.selectedDate}
              onSelectDate={store.setSelectedDate}
              getProjectById={store.getProjectById}
            />
          )}

          {store.viewMode === 'board' && (
            <BoardView
              tasks={store.filteredTasks}
              projects={store.projects}
              onToggle={store.toggleTaskComplete}
              getProjectById={store.getProjectById}
            />
          )}
        </main>
      </div>

      {/* Task Dialog */}
      <TaskDialog
        open={isTaskDialogOpen}
        onOpenChange={setIsTaskDialogOpen}
        task={editingTask}
        projects={store.projects}
        onSave={handleSaveTask}
        onUpdate={store.updateTask}
      />
    </div>
  )
}

export default App
