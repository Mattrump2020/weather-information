export type TaskStatus = 'pending' | 'checked'
export type TaskCategory = 'general' | 'travel' | 'daily' | 'work'

export interface User {
  id:            string
  username:      string
  email:         string
  password_hash: string
  created_at:    Date
  updated_at:    Date
}

export interface Task {
  id:          string
  user_id:     string
  title:       string
  description: string | null
  city:        string | null
  category:    TaskCategory
  status:      TaskStatus
  created_at:  Date
  updated_at:  Date
}

export interface WeatherCache {
  id:          string
  user_id:     string | null
  city:        string
  temperature: number | null
  humidity:    number | null
  conditions:  string | null
  fetched_at:  Date
}

export interface WeatherData {
  temperature: number
  humidity:    number
  conditions:  string
  city:        string
}

// What the user sends when creating a task
export type CreateTaskInput = Omit<Task, 'id' | 'created_at' | 'updated_at'>

// What the user sends when updating — all fields optional
export type UpdateTaskInput = Partial<Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>>

// JWT payload shape
export interface JwtPayload {
  userId: string
  email:  string
}

// Extend Express Request to include our user after auth middleware runs
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload
    }
  }
}