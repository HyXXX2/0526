import { useState, useCallback, useMemo } from 'react'
import type { Task, Project, ViewMode } from '@/types'

const defaultProjects: Project[] = [
  { id: 'inbox', name: '收件匣', color: '#5B9BD5', icon: 'inbox' },
  { id: 'work', name: '工作', color: '#70C1B3', icon: 'briefcase' },
  { id: 'personal', name: '個人', color: '#FFE066', icon: 'user' },
  { id: 'learning', name: '學習', color: '#B68AFF', icon: 'book' },
]

const generateId = () => Math.random().toString(36).substring(2, 15)

const initialTasks: Task[] = [
  {
    id: generateId(),
    title: '完成專案企劃書',
    description: '撰寫 Q3 行銷專案的企劃書，包含預算和時程規劃',
    completed: false,
    priority: 'high',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    projectId: 'work',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: '準備週會簡報',
    description: '整理本週工作進度與下週計畫',
    completed: false,
    priority: 'medium',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    projectId: 'work',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: '閱讀《原子習慣》',
    description: '每天閱讀 30 分鐘',
    completed: true,
    priority: 'low',
    dueDate: null,
    projectId: 'personal',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: '學習 React 進階模式',
    description: '學習 Compound Components 和 Render Props 模式',
    completed: false,
    priority: 'medium',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    projectId: 'learning',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: '預約牙醫檢查',
    description: '半年一次的例行檢查',
    completed: false,
    priority: 'low',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    projectId: 'personal',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId(),
    title: '回覆客戶郵件',
    description: '處理 inbox 中的重要郵件',
    completed: false,
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    projectId: 'inbox',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export function useTaskStore() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...task,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }, [])

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    )
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  const toggleTaskComplete = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
          : task
      )
    )
  }, [])

  const addProject = useCallback((project: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...project,
      id: generateId(),
    }
    setProjects((prev) => [...prev, newProject])
  }, [])

  const deleteProject = useCallback((id: string) => {
    if (['inbox', 'work', 'personal', 'learning'].includes(id)) return
    setProjects((prev) => prev.filter((p) => p.id !== id))
    setTasks((prev) => prev.filter((t) => t.projectId !== id))
    if (activeProjectId === id) setActiveProjectId(null)
  }, [activeProjectId])

  const filteredTasks = useMemo(() => {
    let result = tasks

    if (activeProjectId) {
      result = result.filter((task) => task.projectId === activeProjectId)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      )
    }

    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0]
      result = result.filter((task) => task.dueDate === dateStr)
    }

    return result
  }, [tasks, activeProjectId, searchQuery, selectedDate])

  const taskStats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const today = new Date().toISOString().split('T')[0]
    const dueToday = tasks.filter((t) => t.dueDate === today && !t.completed).length
    const overdue = tasks.filter(
      (t) => t.dueDate && t.dueDate < today && !t.completed
    ).length
    const highPriority = tasks.filter((t) => t.priority === 'high' && !t.completed).length

    return { total, completed, dueToday, overdue, highPriority }
  }, [tasks])

  const getProjectById = useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects]
  )

  return {
    tasks,
    projects,
    activeProjectId,
    searchQuery,
    viewMode,
    selectedDate,
    filteredTasks,
    taskStats,
    setActiveProjectId,
    setSearchQuery,
    setViewMode,
    setSelectedDate,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    addProject,
    deleteProject,
    getProjectById,
  }
}

export type TaskStore = ReturnType<typeof useTaskStore>
