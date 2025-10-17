
const {Schema,model} = require('mongoose');

const category = new Schema({

title:{
    type: String,
    required: true,
    unique: true,
},
description:{
    type: String,
}
},

{
    timestamps: true, // <-- createdAt et updatedAt
    

});

const Categories = model('Category', category)


module.exports = { Categories }