"use client"

import { useState, useEffect } from "react"
import { TaskForm } from "@/components/task-form"
import { TaskCard } from "@/components/task-card"
import { ProgressCard } from "@/components/progress-card"
import { GraduationCap, Inbox } from "lucide-react"

interface Task {
  id: string
  subject: string
  topic: string
  deadline: string
  completed: boolean
}

const STORAGE_KEY = "study-planner-tasks"

export function StudyPlanner() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load tasks from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setTasks(JSON.parse(stored))
      } catch {
        console.error("Failed to parse stored tasks")
      }
    }
    setIsLoaded(true)
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }
  }, [tasks, isLoaded])

  const addTask = (taskData: { subject: string; topic: string; deadline: string }) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...taskData,
      completed: false,
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const completedCount = tasks.filter((t) => t.completed).length

  // Sort tasks: incomplete first (sorted by deadline), then completed
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
  })

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-balance">
            My Study Planner
          </h1>
          <p className="text-muted-foreground text-balance">
            Plan your daily study tasks and stay consistent with your goals
          </p>
        </header>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Progress Card */}
          <ProgressCard total={tasks.length} completed={completedCount} />

          {/* Task Form */}
          <TaskForm onAddTask={addTask} />

          {/* Tasks List */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Inbox className="w-5 h-5 text-primary" />
              Your Tasks
              {tasks.length > 0 && (
                <span className="text-sm font-normal text-muted-foreground">
                  ({tasks.length} {tasks.length === 1 ? "task" : "tasks"})
                </span>
              )}
            </h2>

            {sortedTasks.length === 0 ? (
              <div className="bg-card rounded-2xl p-12 text-center border border-border">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary mb-4">
                  <Inbox className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-1">No tasks yet</p>
                <p className="text-sm text-muted-foreground/70">
                  Add your first study task above to get started
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {sortedTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={toggleComplete}
                    onDelete={deleteTask}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
