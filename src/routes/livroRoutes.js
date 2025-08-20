 import { Router } from "express";
 import { cadastrarLivro } from "../controllers/livrosController.js";

 const router = Router()

 router.post("/", cadastrarLivro)
 export default router;