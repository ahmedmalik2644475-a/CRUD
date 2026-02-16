const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mongopractice')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

const UserSchema = mongoose.Schema({
  name: String,
  username: String,
  email: String,
  age: Number
});

module.exports = mongoose.model('User', UserSchema);
