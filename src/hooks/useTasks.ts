import { useState, useMemo } from 'react'
import { mockTasks } from '../data/mockTasks'
import type { Filters, Status, Task } from '../types'

const defaultFilters: Filters = {
  status: [],
  priority: [],
  assignee: [],
  dueDateFrom: '',
  dueDateTo: '',
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [filters, setFilters] = useState<Filters>(defaultFilters)

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filters.status.length > 0 && !filters.status.includes(task.status)) {
        return false
      }
      if (filters.priority.length > 0 && !filters.priority.includes(task.priority)) {
        return false
      }
      if (filters.assignee.length > 0 && !filters.assignee.includes(task.assignee)) {
        return false
      }
      if (filters.dueDateFrom && task.dueDate < filters.dueDateFrom) {
        return false
      }
      if (filters.dueDateTo && task.dueDate > filters.dueDateTo) {
        return false
      }
      return true
    })
  }, [tasks, filters])

  const hasActiveFilters = useMemo(() => {
    return (
      filters.status.length > 0 ||
      filters.priority.length > 0 ||
      filters.assignee.length > 0 ||
      filters.dueDateFrom !== '' ||
      filters.dueDateTo !== ''
    )
  }, [filters])

  const clearFilters = () => {
    setFilters(defaultFilters)
  }

  const updateTaskStatus = (taskId: string, newStatus: Status) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    )
  }

  const moveTask = (taskId: string, newStatus: Status) => {
    updateTaskStatus(taskId, newStatus)
  }

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filters,
    setFilters,
    hasActiveFilters,
    clearFilters,
    updateTaskStatus,
    moveTask,
  }
}
