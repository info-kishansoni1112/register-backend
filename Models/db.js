const mongoose = require('mongoose');

const mongo_url = process.env.MONGO_CONN;

// await mongoose.connect(srvUri, {
//       // Forces Node to prefer IPv4 over IPv6, which often resolves local DNS bugs
//       family: 4, 
//     });
mongoose.connect(mongo_url,{
      // Forces Node to prefer IPv4 over IPv6, which often resolves local DNS bugs
      family: 4, 
    })
    .then(() => {
        console.log('MongoDB Connected...');
    }).catch((err) => {
        console.log('MongoDB Connection Error: ', err);
    })