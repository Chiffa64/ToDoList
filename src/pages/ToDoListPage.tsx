import { useState } from "react"
import { Form } from "../components/Form/Form"
import { ToDoList } from "../components/ToDoList/ToDoList"
import { ToDo } from "../models/todo-items"
import toast, { Toaster } from 'react-hot-toast'

export const ToDoListPage = () => {
    const [todos, setTodos] = useState<ToDo[]>([
        {
            id: 0,
            text: 'Первая задача',
            isDone: false
        },
        {
            id: 1,
            text: 'Вторая задача',
            isDone: true
        },
        {
            id: 2,
            text: 'Третья задача',
            isDone: true
        }
    ])


    const creatNewToDo = (text: string) => {
        const newToDo: ToDo = {
            id: todos.length,
            text: text,
            isDone: false
        }
        setTodos([...todos, newToDo])
        toast.success('Задача создана')
    }

    const updateToDo = (toDoItem: ToDo) => {
        const newTodos = todos.map((todo) => {
            if (todo.id === toDoItem.id) {
                todo.isDone = !todo.isDone
            }

            return todo
        })
        toast('Задача обновлена')
        setTodos(newTodos)
    }

    const deleteToDo = (toDoItem: ToDo) => {
        const newTodos = todos.filter((todo) => todo.id !== toDoItem.id)
        setTodos(newTodos)
        toast.error('Задача удалена')
    }

    return (
        <>



            <Form creatNewToDo={creatNewToDo} />

            <ToDoList todos={todos} updateToDo={updateToDo} deleteToDo={deleteToDo} />

            <Toaster position="bottom-right" />

        </>

    )
}