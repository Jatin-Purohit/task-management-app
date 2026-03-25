export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type Status = 'todo' | 'in-progress' | 'in-review' | 'done'

export interface Task {
  id: string
  title: string
  assignee: string
  priority: Priority
  status: Status
  dueDate: string
  startDate?: string
}

export interface User {
  id: string
  name: string
  avatar?: string
}

export interface Filters {
  status: Status[]
  priority: Priority[]
  assignee: string[]
  dueDateFrom: string
  dueDateTo: string
}
