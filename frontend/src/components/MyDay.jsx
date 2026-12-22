import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../api'

export default function MyDay({ token, onBack }) {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const loadTasks = useCallback(async () => {
    try {
      setError('')
      const data = await apiRequest('/tasks', { token })
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  async function addTask(event) {
    event.preventDefault()
    if (!title.trim()) return

    try {
      setSaving(true)
      setError('')
      const task = await apiRequest('/tasks', {
        method: 'POST',
        token,
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || null,
        }),
      })
      setTasks((current) => [task, ...current])
      setTitle('')
      setDescription('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function toggleTask(task) {
    try {
      setError('')
      const updated = await apiRequest(`/tasks/${task.id}`, {
        method: 'PATCH',
        token,
        body: JSON.stringify({ is_completed: !task.is_completed }),
      })
      setTasks((current) =>
        current.map((item) => item.id === updated.id ? updated : item)
      )
    } catch (err) {
      setError(err.message)
    }
  }

  async function deleteTask(taskId) {
    try {
      setError('')
      await apiRequest(`/tasks/${taskId}`, {
        method: 'DELETE',
        token,
      })
      setTasks((current) => current.filter((task) => task.id !== taskId))
    } catch (err) {
      setError(err.message)
    }
  }

  const completed = tasks.filter((task) => task.is_completed).length
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0

  return (
    <section className="my-day-page">
      <button className="my-day-back" onClick={onBack}>
        ← Back to dashboard
      </button>

      <div className="my-day-heading">
        <span className="auth-eyebrow">MAKE TODAY COUNT</span>
        <h1>My <span className="gradient-text">Day.</span></h1>
        <p>One task at a time. Make space for what matters.</p>
      </div>

      <div className="my-day-progress">
        <div className="my-day-progress-info">
          <strong>Today's progress</strong>
          <span>{completed} of {tasks.length} completed · {progress}%</span>
        </div>
        <div className="my-day-progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>
      </div>

      <form className="my-day-form" onSubmit={addTask}>
        <label htmlFor="task-title">Add a task</label>
        <input
          id="task-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What would you like to accomplish?"
          maxLength={160}
          required
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Add a note (optional)"
          maxLength={1000}
          rows={2}
        />
        <button type="submit" disabled={saving || !title.trim()}>
          {saving ? 'Adding...' : '+ Add task'}
        </button>
      </form>

      {error && <p className="my-day-error">{error}</p>}

      <div className="my-day-list-heading">
        <h2>Your tasks</h2>
        <span>{tasks.length} tasks</span>
      </div>

      {loading ? (
        <p className="my-day-empty">Loading your tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="my-day-empty">
          <span>✦</span>
          <h3>A fresh start.</h3>
          <p>Add your first task and make today yours.</p>
        </div>
      ) : (
        <div className="my-day-task-list">
          {tasks.map((task) => (
            <article className="my-day-task" key={task.id}>
              <label className="my-day-task-label">
                <input
                  type="checkbox"
                  checked={task.is_completed}
                  onChange={() => toggleTask(task)}
                />
                <span className={task.is_completed ? 'task-done' : ''}>
                  <strong>{task.title}</strong>
                  {task.description && <small>{task.description}</small>}
                </span>
              </label>
              <button
                className="my-day-delete"
                type="button"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete ${task.title}`}
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
