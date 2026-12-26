import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { expect, jest, test } from '@jest/globals'
import TaskList from '../src/components/dashboard/TaskList'
import RecentNotes from '../src/components/dashboard/RecentNotes'

const notes = [
  { id: 1, title: 'Today note', text: 'First note', status: 'To do', createdAt: '2026-01-10T12:00:00', updatedAt: '2026-01-10T12:00:00' },
  { id: 2, title: 'Other day', text: 'Second note', status: 'To do', createdAt: '2026-01-09T12:00:00', updatedAt: '2026-01-09T12:00:00' },
  { id: 3, title: 'Completed note', text: 'Third note', status: 'Ready', createdAt: '2026-01-10T12:00:00', updatedAt: '2026-01-11T12:00:00' },
  { id: 4, title: 'Newest note', text: 'Fourth note', status: 'Ready', createdAt: '2026-01-10T12:00:00', updatedAt: '2026-01-12T12:00:00' },
]

test('shows only active notes created on the selected date', () => {
  render(<TaskList notes={notes} selectedDate={new Date(2026, 0, 10)} onComplete={jest.fn()} />)
  expect(screen.getByText('Today note')).toBeInTheDocument()
  expect(screen.queryByText('Other day')).not.toBeInTheDocument()
  expect(screen.queryByText('Completed note')).not.toBeInTheDocument()
})

test('calls the completion action for the selected note', async () => {
  const onComplete = jest.fn().mockResolvedValue(undefined)
  render(<TaskList notes={notes} selectedDate={new Date(2026, 0, 10)} onComplete={onComplete} />)
  fireEvent.click(screen.getByRole('checkbox', { name: 'Mark Today note as complete' }))
  await waitFor(() => expect(onComplete).toHaveBeenCalledWith(notes[0]))
})

test('recent notes shows the three most recently updated notes', () => {
  render(<RecentNotes notes={notes} />)
  expect(screen.getByText('Newest note')).toBeInTheDocument()
  expect(screen.getByText('Completed note')).toBeInTheDocument()
  expect(screen.getByText('Today note')).toBeInTheDocument()
  expect(screen.queryByText('Other day')).not.toBeInTheDocument()
})
