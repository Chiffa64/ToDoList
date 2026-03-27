import { Link } from "react-router-dom"
import { ToDo } from "../../models/todo-items"
import classes from './ListItem.module.scss'

export const ListItem = ({ todo }: { todo: ToDo }) => {
    return (

        <Link
            className={`${classes.link} ${todo.isDone ? classes.done : classes.notdone}`}
            to={`/list/${todo.id}`}>{todo.text}
        </Link>

    )
}