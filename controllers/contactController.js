const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel');

//@desc Get all contacts
//@route GET /api/contacts
//@access Private
const getContacts = asyncHandler(async(req, res) => {
  const contacts = await Contact.find({user_id: req.user.id});
  res.json(contacts);
});

//@desc Create a new contact
//@route POST /api/contacts
//@access Private
const createContact = asyncHandler(async(req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error('Please fill in all fields');
  }
  const contact = await Contact.create({
    name,
    email,
    phone,
    user_id: req.user.id
  });
  res.status(201).json(contact);
});

//@desc Get a contact by ID
//@route GET /api/contacts/:id
//@access Private
const getContactById = asyncHandler(async(req, res) => {
  const contact = await Contact.findById({ _id: req.params.id, user_id: req.user.id },);
  if (!contact) {
    res.status(404);
    throw new Error('Contact not found');
  }
  res.json(contact);
});

//@desc Update a contact
//@route PUT /api/contacts/:id
//@access Private
// const updateContact = asyncHandler(async(req, res) => {
//   const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   if (!contact) {
//     res.status(404);
//     throw new Error('Contact not found');
//   }
//   res.json(contact);
// });

const updateContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findOneAndUpdate(
    { _id: req.params.id, user_id: req.user.id },
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  if (!contact) {
    res.status(404);
    throw new Error('Contact not found');
  }

  res.status(200).json(contact);
});

//@desc Delete a contact
//@route DELETE /api/contacts/:id
//@access Private
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findOneAndDelete({
    _id: req.params.id,
    user_id: req.user.id,
  });

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  res.status(200).json({
    message: `Contact deleted: ${contact.name} ${contact.phone}`,
  });
});


module.exports = {
  getContacts,
  createContact,
  getContactById,
  updateContact,
  deleteContact
};