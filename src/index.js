'use strict';

/**
 * @module @onlineapps/connector-cookbook
 * 
 * Main entry point for the connector-cookbook module.
 * Provides parser and validator for workflow cookbook JSON format.
 */

const { 
  parseCookbookFromFile, 
  parseCookbookFromObject 
} = require('./parser/cookbookParser');

const { 
  validateCookbook, 
  CookbookValidationError 
} = require('./parser/cookbookValidator');

module.exports = {
  /**
   * Parse and validate cookbook from a JSON file
   * @type {Function}
   */
  parseCookbookFromFile,
  
  /**
   * Parse and validate cookbook from a JavaScript object
   * @type {Function}
   */
  parseCookbookFromObject,
  
  /**
   * Validate a cookbook object against the schema
   * @type {Function}
   */
  validateCookbook,
  
  /**
   * Custom error class for cookbook validation errors
   * @type {Class}
   */
  CookbookValidationError,
  
  /**
   * Convenience class for backwards compatibility
   */
  CookbookParser: {
    fromFile: parseCookbookFromFile,
    fromObject: parseCookbookFromObject
  },
  
  /**
   * Convenience class for backwards compatibility
   */
  CookbookValidator: {
    validate: validateCookbook,
    ValidationError: CookbookValidationError
  }
};