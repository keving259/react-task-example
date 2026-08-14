import { createContext, useState } from "react";
import { tasks } from "../data/tasks";
import { useEffect } from "react";
import { tasks as data } from "../data/tasks";

export const TaskContext = createContext(); // Nombre del contexto (TaskContext): Retorna un objeto TaskContext que almacena los datos

export function TaskContextProvider(props) { // Componente que engloba al resto de componentes

    const [tasks, setTasks] = useState([]); // El elemento padre recibe tasks para que esté disponible para los elementos hijos

    function createTask(task) {
        setTasks([...tasks, {
            title: task.title,
            id: tasks.length, // Se usa la longitud del objeto como ID para la nueva tarea
            description: task.description
        }]) // Se hace una copia del arreglo tasks a la que se le agrega la nueva task. Este nuevo arreglo es asignado a setTasks
    };

    function deleteTask(taskId) {
        setTasks(tasks.filter(task => task.id !== taskId)); // Se establece un nuevo arreglo que no incluye el elemento con el ID dado
    };

    // Cuando el componente TaskContext es creado se ejecuta el useEffect, que establece los datos que vienen de ../data/tasks.js
    useEffect(() => {
        setTasks(data)
    }, []);

    return (
        <TaskContext.Provider value={{
            tasks,
            deleteTask,
            createTask
        }}>
            {props.children}
        </TaskContext.Provider>
    );
};
