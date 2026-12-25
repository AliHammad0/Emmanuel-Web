import express from "express";

import {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
} from "../controllers/contact.js";

const contactRoutes = express.Router();

// Create Contact
contactRoutes.post("/", createContact);

// Get All Contacts
contactRoutes.get("/", getContacts);

// Get Single Contact
contactRoutes.get("/:id", getContactById);

// Update Contact
contactRoutes.put("/:id", updateContact);

// Delete Contact
contactRoutes.delete("/:id", deleteContact);

export default contactRoutes;