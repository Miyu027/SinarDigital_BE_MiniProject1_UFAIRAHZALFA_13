import express from "express";
import ItemController from "../controllers/ItemsController.js";

const router = express.Router();

router.post("/", ItemController.createItem);
router.get("/", ItemController.getItems);
router.put("/:id", ItemController.editItem);
router.delete("/:id", ItemController.deleteItem);

export default router;
