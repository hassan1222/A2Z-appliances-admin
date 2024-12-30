const mongoose = require('mongoose');


const blogSchema = mongoose.Schema({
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
    fullContent: {
       type: String, 
       required: true 
   },
    headerImage: { 
      type: String, 
    },
     metaTitle :{
        type: String,
        required: true,
     },
     metaDescription :{
        type: String,
        required: true,
     },
     metaKeyword: {
      type: [String],
      required: true
    },    
},{  timestamps: true,}
)

module.exports = mongoose.model("Blog", blogSchema);