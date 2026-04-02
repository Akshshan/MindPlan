"use client"

import { TrendingUp, BookCheck, ListTodo, Target } from "lucide-react"

interface ProgressCardProps {
  total: number
  completed: number
}

export function ProgressCard({ total, completed }: ProgressCardProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0
  const pending = total - completed

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-card-foreground flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Progress Overview
        </h2>
        <span className="text-3xl font-bold text-primary">{percentage}%</span>
      </div>
      
      {/* Progress Bar */}
      <div className="relative h-4 bg-secondary rounded-full overflow-hidden mb-6">
        <div 
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 rounded-xl bg-secondary/50">
          <div className="flex justify-center mb-2">
            <ListTodo className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold text-card-foreground">{total}</p>
          <p className="text-xs text-muted-foreground">Total Tasks</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-accent/10">
          <div className="flex justify-center mb-2">
            <BookCheck className="w-5 h-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-accent">{completed}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-chart-5/10">
          <div className="flex justify-center mb-2">
            <Target className="w-5 h-5 text-chart-5" />
          </div>
          <p className="text-2xl font-bold text-chart-5">{pending}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>
      </div>
    </div>
  )
}
