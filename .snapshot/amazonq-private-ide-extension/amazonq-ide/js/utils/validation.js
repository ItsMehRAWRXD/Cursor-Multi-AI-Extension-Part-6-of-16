/**
 * Validation utilities for file paths and inputs
 */
class Validator {
    /**
     * Validates file path
     * @param {string} filePath - Path to validate
     * @returns {Object} - {valid: boolean, error: string}
     */
    static validateFilePath(filePath) {
        if (!filePath || typeof filePath !== 'string') {
            return { valid: false, error: 'File path is required' };
        }

        if (filePath.length > 260) {
            return { valid: false, error: 'File path too long (max 260 characters)' };
        }

        const invalidChars = /[<>:"|?*]/;
        if (invalidChars.test(filePath)) {
            return { valid: false, error: 'File path contains invalid characters' };
        }

        if (filePath.includes('..')) {
            return { valid: false, error: 'Path traversal not allowed' };
        }

        return { valid: true };
    }

    /**
     * Validates DOM element exists
     * @param {string} selector - DOM selector
     * @returns {HTMLElement|null}
     */
    static getElement(selector) {
        const element = document.getElementById(selector) || document.querySelector(selector);
        if (!element) {
            console.warn(`Element not found: ${selector}`);
        }
        return element;
    }

    /**
     * Safely executes function with error handling
     * @param {Function} fn - Function to execute
     * @param {string} context - Context for error message
     */
    static async safeExecute(fn, context = 'Operation') {
        try {
            return await fn();
        } catch (error) {
            console.error(`${context} failed:`, error);
            throw error;
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validator;
}
