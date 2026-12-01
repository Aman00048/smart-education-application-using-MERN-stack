const mongoose = require('mongoose');
const Owner = require('./owner'); 
require("dotenv").config();
const URL=process.env.URL;
//console.log(URL)
mongoose.connect("mongodb://127.0.0.1:27017/smart-education");// here give mongodb link
async function createOwner() {
  const existingOwner = await Owner.findOne({ singleton: 'ONLY_ONE_OWNER' });

  if (existingOwner) {
    console.log('Owner already exists');
    process.exit(0);
  }

  const owner = new Owner({
    ownername: 'aman kumar singh',
    email: 'aman@gmail.com',
    password: '$2b$10$4JjHzasQgV33FIaLQbNpQ.XLSFzudSE64Dlf/UVKX6B7yjiQnNFzW', // give in hashed form
    role: 'owner',
    singleton: 'ONLY_ONE_OWNER'
  });

  await owner.save();
  console.log('Owner created successfully');
  process.exit(0);
}

createOwner().catch((err) => {
  console.error('Error creating owner:', err);
  process.exit(1);
});

// run direct in terminal for bycript password 
// node -e "require('bcrypt').hash('aman',10).then(console.log)"