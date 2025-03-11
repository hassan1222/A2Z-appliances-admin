const mongoose = require('mongoose');

const blogSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    categories: [{ type: String }],
    description: {
      type: String,
    },
    fullContent: {
      type: String,
    },
    headerImage: {
      type: String,
    },
    alt: {
      type: String,
    },
    publish: {
      type: Boolean,
      default: false,
    },
    metaTitle: {
      type: String,
    },
    metaDescription: {
      type: String,
    },
    publishDate: { 
      type: Date, 
      default: null },

    metaKeyword: {
      type: [String],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);
