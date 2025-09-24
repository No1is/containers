import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Todo from '../src/Todos/Todo'

const baseTodo = { id:'1', text: 'this is test', done: false }
const func = () => {}

describe('Todo component', () => {
    it('renders the text', () => {
        render(<Todo todo={baseTodo} deleteTodo={func} completeTodo={func}/>)
        expect(screen.getByText('this is test')).toBeInTheDocument()
    })

    it('shows the correct controls when not done', () => {
        render(<Todo todo={{  ...baseTodo, done: false }} deleteTodo={func} completeTodo={func}/>)
        expect(screen.getByText('This todo is not done')).toBeInTheDocument()
        expect(screen.getByText('Delete')).toBeInTheDocument()
        expect(screen.getByText('Set as done')).toBeInTheDocument()
    })

    it('shows the correct controls when done', () => {
        render(<Todo todo={{ ...baseTodo, done: true }} deleteTodo={func} completeTodo={func} />)
        expect(screen.getByText('This todo is done')).toBeInTheDocument()
        expect(screen.getByText('Delete')).toBeInTheDocument()
        expect(screen.queryByText('Set as done')).not.toBeInTheDocument()
    })

    it('calls delete and complete with the todo object', () => {
        const deleteTodo = vi.fn()
        const completeTodo = vi.fn()
        render(<Todo todo={baseTodo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

        screen.getByText('Delete').click()
        expect(deleteTodo).toHaveBeenCalledWith(baseTodo)

        screen.getByText('Set as done').click()
        expect(completeTodo).toHaveBeenCalledWith(baseTodo)
    })
})