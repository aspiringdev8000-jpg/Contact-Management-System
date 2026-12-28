const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
  {
    names: {
        type: String,
        required: [ true, 'Please add your full names']
    },
    username: {
        type: String,
        required: [ true, 'Please add your username'],
        unique: [   true, 'Username already exists']
    },
    email: {
        type: String,
        required: [ true, 'Please add your email'],
        unique: [   true, 'Email already exists'],
    },
    password: {
        type: String,
        required: [ true, 'Please add your password']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('User', userSchema);