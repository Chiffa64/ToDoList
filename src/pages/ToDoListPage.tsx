import { Form } from "../components/Form/Form"
import { ToDoList } from "../components/ToDoList/ToDoList"
import { ToDo } from "../models/todo-items"
import { Toaster } from 'react-hot-toast'
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../store"
import { createAction, deleteAction, updateAction } from "../feature/todoList"


export const ToDoListPage = () => {
    const todoList = useSelector((state: RootState) => state.todoList.todos)
    const dispatch = useDispatch()

    const creatNewToDo = (text: string) => {
        dispatch(createAction(text))
    }

    const updateToDo = (toDoItem: ToDo) => {
        dispatch(updateAction(toDoItem))
    }

    const deleteToDo = (toDoItem: ToDo) => {
        dispatch(deleteAction(toDoItem))
    }

    return (
        <>



            <Form creatNewToDo={creatNewToDo} />

            <ToDoList todos={todoList} updateToDo={updateToDo} deleteToDo={deleteToDo} />

            <Toaster position="bottom-right" />

        </>

    )
}