import { ToDo } from '../../../models/todo-items'
import './ToDoListItem.scss'
import toast, { Toaster } from 'react-hot-toast'

const notify = () => toast.success('Successfully created!')

export const ToDOListItem = (props: { toDoItem: ToDo, updateToDo: Function, deleteToDo: Function }) => {
    return (
        <li className="todo-list-item__wrapper">
            <span>{props.toDoItem.text}</span>
            <div className="todo-list-item__buttons">
                <button
                    className="btn-trash"
                    onClick={() => props.deleteToDo(props.toDoItem)}
                ></button>

                <button
                    className={props.toDoItem.isDone ? 'btn-check' : 'btn-uncheck'}
                    onClick={() => props.updateToDo(props.toDoItem)}
                ></button>
            </div>
        </li>
    )
}