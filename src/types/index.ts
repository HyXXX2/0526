export interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  projectId: string
  createdAt: string
  updatedAt: string
}

export interface Project {
  id: string
  name: string
  color: string
  icon: string
}

export type ViewMode = 'list' | 'calendar' | 'board'

export interface AppState {
  tasks: Task[]
  projects: Project[]
  activeProjectId: string | null
  searchQuery: string
  viewMode: ViewMode
  selectedDate: Date | null
}
