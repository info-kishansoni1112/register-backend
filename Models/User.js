const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({

    firstname: {
        type: String,
        required: true,
    },

    lastname: {
        type: String,
        required: true,
    },

    mobileNo: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    address: {
        type: String,
        required: true,
    },
        departmentDetails: [
        {
            firstName: {
                type: String,
                required: true,
            },

            departmentName: {
                type: String,
                required: true,
            },

            mobile: {
                type: String,
            }
        }
    ]

});

const UserModel = mongoose.model('users', UserSchema);
module.exports = UserModel;