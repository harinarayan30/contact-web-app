const express = require("express");
const { check } = require("express-validator");
const {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const auth = require("../middleware/auth");

const router = express.Router();

// All contact routes are protected
router.use(auth);

// @route   GET /api/contacts
router.get("/", getContacts);

// @route   POST /api/contacts
router.post(
  "/",
  [check("name", "Contact name is required").notEmpty()],
  createContact
);

// @route   PUT /api/contacts/:id
router.put("/:id", updateContact);

// @route   DELETE /api/contacts/:id
router.delete("/:id", deleteContact);

module.exports = router;
