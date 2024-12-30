const {check,validationResult} = require('express-validator')

const blogAddValidationRules= () => {
    return [
      check("title", "Name is required").not().isEmpty(),
      check("category", "Category is required").not().notEmpty,
      check("description", "Description is required").not().notEmpty(),
      check("metaTitle","Meta Title is required").not().notEmpty(),
      check("metaDescription", "Meta Description is required").not().notEmpty(),
      check("metaKeyword","Meta Keyword is required").not().notEmpty(),
    ];
  };


  module.exports ={
    blogAddValidationRules
  }