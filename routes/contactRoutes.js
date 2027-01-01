const express = require('express');
const router = express.Router();
const validateToken = require('../middleware/validateTokenHandler');

const { 
    getContacts, 
    createContact, 
    getContactById, 
    updateContact, 
    deleteContact 
} = require('../controllers/contactController');

// @route   GET /
router.route('/').get((req, res) => {
  res.json({ message: "Home page" });
});
// @route   GET /api/contacts // @route   POST /api/contacts
router.route("/api/contacts").get(validateToken, getContacts).post(validateToken, createContact);

// @route   GET /api/contacts/:id // @route   PUT /api/contacts/:id // @route   DELETE /api/contacts/:id
router.route("/api/contacts/:id").get(validateToken, getContactById).put(validateToken, updateContact).delete(validateToken, deleteContact);





module.exports = router;