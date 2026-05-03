import * as taskService from "../services/taskService.js";

export async function getTasks (req, res) {
    try{
        const tasks = await taskService.tasks();

        res.json(tasks);
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "Erorr del servidor"
        })
    }
}

export async function createTask (req, res) {
    const { title } = req.body;

    if(!title || title.trim() === ""){
        return res.status(400).json({
            message: "El titulo es Obligatorio."
        });
    }

    try{
        const task = await taskService.create(title);
        return res.status(201).json(task);
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "No se pudo crear la Tarea."
        })
    }
}

export async function editTask (req, res) {
    const { title } = req.body;
    const taskId = parseInt(req.params.id);

    if(!title || isNaN(taskId)){
        return res.status(400).json({
            message: "ID inválido."
        })
    }

    try{
        const task = await taskService.modify(taskId, { title });
        
        res.status(200).json(task);

    } catch(error){
        console.log(error);
        res.status(500).json({
            message: "No se pudo modificar la tarea."
        })
    }
}

export async function deleteTask (req, res) {
    const taskId = parseInt(req.params.id);

    if(isNaN(taskId)){
        return res.status(400).json({
            message: "ID inválido."
        });
    }

    try{
        const deleted = await taskService.remove(taskId);

        if(!deleted){
            return res.status(404).json({
                message: "Tarea no encontrada."
            })
        }
        
        return res.status(200).json({
            message: "Tarea Eliminada."
        });
        
    } catch(error) {
        console.log(error);
        
        res.status(500).json({
            message: "No se pudo eliminar la tarea."
        });
    }
}