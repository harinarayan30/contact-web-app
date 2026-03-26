const { validationResult } = require("express-validator");
const Contact = require("../models/Contact");

// @desc    Get all contacts for logged-in user (with search, filter, sort)
// @route   GET /api/contacts?search=&tag=&favorite=&sort=
const getContacts = async (req, res, next) => {
  try {
    const { search, tag, favorite, sort } = req.query;

    // Build filter query
    const query = { userId: req.user.id };

    // Search in name or email using case-insensitive regex
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by tag
    if (tag) {
      query.tags = { $in: [tag] };
    }

    // Filter by favorite
    if (favorite !== undefined) {
      query.favorite = favorite === "true";
    }

    // Sort option (default: newest first)
    let sortOption = { createdAt: -1 };
    if (sort === "name") sortOption = { name: 1 };
    if (sort === "oldest") sortOption = { createdAt: 1 };

    const contacts = await Contact.find(query).sort(sortOption);

    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new contact
// @route   POST /api/contacts
const createContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { name, phone, email, tags, notes } = req.body;

    const contact = await Contact.create({
      userId: req.user.id,
      name,
      phone,
      email,
      tags: tags || [],
      notes,
    });

    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a contact
// @route   PUT /api/contacts/:id
const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Ensure user owns the contact
    if (contact.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedContact);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a contact
// @route   DELETE /api/contacts/:id
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Ensure user owns the contact
    if (contact.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getContacts, createContact, updateContact, deleteContact };
