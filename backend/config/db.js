const mongoose = require('mongoose');

const Mongodb = () => {
    mongoose.connect('mongodb://127.0.0.1:27017/hospital')
        .then(() => {
            console.log("connected succesfully")
        })
        .catch(() => {
            console.log("not connected ")
        })
}


module.exports = Mongodb;
