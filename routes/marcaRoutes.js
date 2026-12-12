import express from "express";
import * as marcaController from "../controller/marcaController.js";

const router = express.Router();

router.get("/marca", marcaController.index);
router.get("/marca/:id", marcaController.show);
router.post("/marca", marcaController.create);
router.put("/marca/:id", marcaController.update);
router.delete("/marca/:id", marcaController.destroy);

export default router;