"use client"

import { Button } from "@/components/ui/button"
import { Check, Trash2, BookOpen, Calendar, Clock } from "lucide-react"

interface Task {
  id: string
  subject: string
  topic: string
  deadline: string
  completed: boolean
}

interface TaskCardProps {
  task: Task
  onToggleComplete: (id: string) => void
  onDelete: (id: string) => void
}

const subjectColors: Record<string, string> = {
  mathematics: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  math: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  science: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  physics: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  chemistry: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  biology: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  english: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  literature: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  history: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  geography: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  art: "bg-chart-5/10 text-chart-5 border-chart-5/20",
  music: "bg-chart-5/10 text-chart-5 border-chart-5/20",
}

function getSubjectColor(subject: string): string {
  const lowerSubject = subject.toLowerCase()
  for (const [key, value] of Object.entries(subjectColors)) {
    if (lowerSubject.includes(key)) {
      return value
    }
  }
  return "bg-primary/10 text-primary border-primary/20"
}

function formatDeadline(deadline: string): { text: string; isOverdue: boolean; isSoon: boolean } {
  const deadlineDate = new Date(deadline)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  deadlineDate.setHours(0, 0, 0, 0)
  
  const diffTime = deadlineDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) {
    return { text: `${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? 's' : ''} overdue`, isOverdue: true, isSoon: false }
  } else if (diffDays === 0) {
    return { text: "Due today", isOverdue: false, isSoon: true }
  } else if (diffDays === 1) {
    return { text: "Due tomorrow", isOverdue: false, isSoon: true }
  } else if (diffDays <= 3) {
    return { text: `${diffDays} days left`, isOverdue: false, isSoon: true }
  } else {
    return { text: `${diffDays} days left`, isOverdue: false, isSoon: false }
  }
}

export function TaskCard({ task, onToggleComplete, onDelete }: TaskCardProps) {
  const subjectColorClass = getSubjectColor(task.subject)
  const { text: deadlineText, isOverdue, isSoon } = formatDeadline(task.deadline)

  return (
    <div 
      className={`
        group relative bg-card rounded-2xl p-5 shadow-sm border border-border 
        transition-all duration-300 hover:shadow-md hover:scale-[1.02]
        ${task.completed ? "opacity-60" : ""}
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${subjectColorClass}`}>
              {task.subject}
            </span>
            {task.completed && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-accent/20 text-accent-foreground">
                Completed
              </span>
            )}
          </div>
          
          <h3 className={`text-base font-semibold text-card-foreground mb-2 ${task.completed ? "line-through" : ""}`}>
            {task.topic}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className={`flex items-center gap-1.5 ${isOverdue ? "text-destructive" : isSoon ? "text-chart-5" : ""}`}>
              <Clock className="w-4 h-4" />
              <span className="font-medium">{deadlineText}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleComplete(task.id)}
            className={`
              rounded-xl h-10 w-10 transition-colors
              ${task.completed 
                ? "bg-accent text-accent-foreground hover:bg-accent/80" 
                : "hover:bg-accent/20 text-muted-foreground hover:text-accent"
              }
            `}
          >
            <Check className="w-5 h-5" />
            <span className="sr-only">{task.completed ? "Mark as incomplete" : "Mark as complete"}</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="rounded-xl h-10 w-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
            <span className="sr-only">Delete task</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
