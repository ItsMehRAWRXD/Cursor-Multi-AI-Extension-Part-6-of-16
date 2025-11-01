const Validator = require('../js/utils/validation');

describe('Validator', () => {
    describe('validateFilePath', () => {
        it('should accept valid file paths', () => {
            const result = Validator.validateFilePath('test.js');
            expect(result.valid).toBe(true);
        });

        it('should reject null or undefined paths', () => {
            expect(Validator.validateFilePath(null).valid).toBe(false);
            expect(Validator.validateFilePath(undefined).valid).toBe(false);
        });

        it('should reject paths with invalid characters', () => {
            const result = Validator.validateFilePath('test<>.js');
            expect(result.valid).toBe(false);
            expect(result.error).toContain('invalid characters');
        });

        it('should reject path traversal attempts', () => {
            const result = Validator.validateFilePath('../../../etc/passwd');
            expect(result.valid).toBe(false);
            expect(result.error).toContain('traversal');
        });

        it('should reject paths that are too long', () => {
            const longPath = 'a'.repeat(300);
            const result = Validator.validateFilePath(longPath);
            expect(result.valid).toBe(false);
            expect(result.error).toContain('too long');
        });
    });

    describe('safeExecute', () => {
        it('should execute function successfully', async () => {
            const fn = jest.fn().mockResolvedValue('success');
            const result = await Validator.safeExecute(fn, 'Test');
            expect(result).toBe('success');
        });

        it('should handle errors gracefully', async () => {
            const fn = jest.fn().mockRejectedValue(new Error('Test error'));
            await expect(Validator.safeExecute(fn, 'Test')).rejects.toThrow('Test error');
        });
    });
});
