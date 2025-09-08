'use strict';

/**
 * @fileoverview
 * Cookbook Parser: loads and parses a JSON cookbook, then validates its structure.
 * Exposes functions to parse from file or from raw JavaScript object.
 */

const fs = require('fs');
const path = require('path');
const { validateCookbook, CookbookValidationError } = require('../parser/cookbookValidator');

/**
 * Read file contents as UTF-8 string.
 * @param {string} filePath - Path to the cookbook JSON file.
 * @returns {string} Raw file contents.
 * @throws {Error} If file cannot be read.
 */
function _readFile(filePath) {
  const absolutePath = path.resolve(filePath);
  return fs.readFileSync(absolutePath, 'utf-8');
}

/**
 * Parse a JSON string into an object.
 * @param {string} jsonString - Raw JSON string.
 * @param {string} context - Context label for error messages.
 * @returns {object} Parsed JavaScript object.
 * @throws {SyntaxError} If JSON is invalid.
 */
function _parseJson(jsonString, context) {
  try {
    return JSON.parse(jsonString);
  } catch (err) {
    const message = `Failed to parse JSON for ${context}: ${err.message}`;
    const syntaxError = new SyntaxError(message);
    syntaxError.originalError = err;
    throw syntaxError;
  }
}

/**
 * Parse and validate a cookbook from a JavaScript object.
 * @param {object} rawObject - JavaScript object representing the cookbook.
 * @returns {object} Validated cookbook object (deep-copied).
 * @throws {CookbookValidationError} If validation fails.
 */
function parseCookbookFromObject(rawObject) {
  // Defensive copy to prevent mutation of original
  const cookbook = JSON.parse(JSON.stringify(rawObject));

  // Validate structure and nested steps
  validateCookbook(cookbook);

  return cookbook;
}

/**
 * Parse and validate a cookbook from a JSON file.
 * @param {string} filePath - Path to the JSON file containing the cookbook.
 * @returns {object} Validated cookbook object.
 * @throws {Error|SyntaxError|CookbookValidationError} If file read, parse, or validation fails.
 */
function parseCookbookFromFile(filePath) {
  // Read raw contents
  const raw = _readFile(filePath);

  // Parse JSON into object
  const parsed = _parseJson(raw, `file '${filePath}'`);

  // Validate and return
  return parseCookbookFromObject(parsed);
}

module.exports = {
  parseCookbookFromFile,
  parseCookbookFromObject,
};
