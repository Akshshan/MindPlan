"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, BookOpen, FileText, Calendar } from "lucide-react"

interface TaskFormProps {
  onAddTask: (task: { subject: string; topic: string; deadline: string }) => void
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [subject, setSubject] = useState("")
  const [topic, setTopic] = useState("")
  const [deadline, setDeadline] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (subject.trim() && topic.trim() && deadline) {
      onAddTask({ subject, topic, deadline })
      setSubject("")
      setTopic("")
      setDeadline("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-card-foreground mb-4 flex items-center gap-2">
        <Plus className="w-5 h-5 text-primary" />
        Add New Task
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Subject
          </label>
          <Input
            type="text"
            placeholder="e.g., Mathematics"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-xl bg-secondary/50 border-border focus:ring-primary"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Topic
          </label>
          <Input
            type="text"
            placeholder="e.g., Calculus Chapter 5"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded-xl bg-secondary/50 border-border focus:ring-primary"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Deadline
          </label>
          <Input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="rounded-xl bg-secondary/50 border-border focus:ring-primary"
          />
        </div>
      </div>
      <Button 
        type="submit" 
        className="mt-4 w-full sm:w-auto rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Task
      </Button>
    </form>
  )
}
