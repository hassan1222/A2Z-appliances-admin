const mongoose = require('mongoose');

const Schema = mongoose.Schema();

const blogSchema = Schema({
    title: {
        type: String,
        required: true,
      },
     category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
     },
     description:{
        type: String,
        required: true,
     },
     metaTitle :{
        type: String,
        required: true,
     },
     metaDescription :{
        type: String,
        required: true,
     },
     metaKeyword :{
        type: String,
        required: true,
     },
     createdAt: {
        type: Date,
        default: Date.now,
      },
      updatedAt: {
        type: Date,
        default: Date.now,
      }, 
},
{
    timestamps: true,
  }
)

module.exports = mongoose.model("Blog", blogSchema);