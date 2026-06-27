const express = require("express");

const router = express.Router();

const userController = require("../controllers/UserController");

// ATENÇÃO: /dashboard deve vir ANTES de /:id
// senão o Express interpreta "dashboard" como um ID
router.get("/dashboard", userController.dashboard);

router.get("/:id", userController.getById);

router.put("/:id", userController.updateSaldo);

router.delete("/:id", userController.delete);

module.exports = router;
