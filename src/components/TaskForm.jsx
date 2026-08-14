import { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

function TaskForm() { // Espera la propiedad createTask

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const { createTask } = useContext(TaskContext);

    const handleSubmit = (e) => {
        e.preventDefault(); // El método preventDefault se usa para que al dar clic en Guardar no se reinicie la página

        createTask({
            title,
            description
        }); // Se ejecuta la función 
        
        // Limpiar el formulario después de hacer clic en enviar
        setTitle('');
        setDescription('');
    };

    return (
        <div className="bg-g mx-w-md mx-auto">
            <form onSubmit={handleSubmit} className='bg-slate-800 p-10 mb-4'>
                <h1 className='text-2xl font-bold text-white mb-3'>Crea tu tarea</h1>
            <input className='bg-white p-3 w-full mb-2'
                placeholder='Escribe tu tarea'
                onChange={(e) => setTitle(e.target.value)}
                value={title} // El valor que contiene va a ser el del estado
                autoFocus // Al cargar la página, el cursor se pone automáticamente en el input
            />
            <textarea className='bg-white p-3 w-full mb-2'
            placeholder='Escribe la descripción del tarea'
                onChange={(e) => setDescription(e.target.value)}
                value={description}
            ></textarea>
            <button className='bg-indigo-500 px-3 py-1 text-white'>
                Guardar
            </button>
        </form>
        </div>
    );
}

export default TaskForm
