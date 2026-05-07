import { createTask, deleteTask, editTask, getTasks } from "../controllers/taskController.js";
import { Router } from "express";

const router = Router();

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", editTask);
router.delete("/:id", deleteTask);

export default router;