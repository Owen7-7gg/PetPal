const express = require("express");
const router = express.Router();
const controller = require("../controllers/petsController");

// CREATE a pet
router.post("/", controller.createPet);

// READ all pets
router.get("/", controller.getPets);

// READ pet by ID
router.get("/:id", controller.getPetById);

// UPDATE a pet
router.put("/:id", controller.updatePet);

// DELETE a pet
router.delete("/:id", controller.deletePet);

module.exports = router;
