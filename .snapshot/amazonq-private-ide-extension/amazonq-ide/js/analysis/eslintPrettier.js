/**
 * ESLint/Prettier Integration - Hidden Power Feature
 * Advanced code linting and formatting with real-time feedback
 */

class ESLintPrettierIntegration {
    constructor(ide) {
        this.ide = ide;
        this.eslintConfig = this.getDefaultESLintConfig();
        this.prettierConfig = this.getDefaultPrettierConfig();
        this.rules = this.initializeRules();
        this.formatter = this.initializeFormatter();
        
        this.initialize();
    }

    initialize() {
        console.log('ESLint/Prettier Integration initialized');
        this.setupRealTimeLinting();
        this.setupAutoFormatting();
    }

    getDefaultESLintConfig() {
        return {
            env: {
                browser: true,
                es2021: true,
                node: true
            },
            extends: [
                'eslint:recommended'
            ],
            parserOptions: {
                ecmaVersion: 12,
                sourceType: 'module'
            },
            rules: {
                'indent': ['error', 2],
                'linebreak-style': ['error', 'unix'],
                'quotes': ['error', 'single'],
                'semi': ['error', 'always'],
                'no-unused-vars': 'warn',
                'no-console': 'warn',
                'no-debugger': 'error',
                'no-duplicate-imports': 'error',
                'no-var': 'error',
                'prefer-const': 'error',
                'prefer-arrow-callback': 'error',
                'arrow-spacing': 'error',
                'no-trailing-spaces': 'error',
                'eol-last': 'error',
                'comma-dangle': ['error', 'never'],
                'max-len': ['warn', { 'code': 100 }],
                'complexity': ['warn', 10],
                'max-depth': ['warn', 4],
                'max-lines-per-function': ['warn', 50],
                'no-magic-numbers': ['warn', { 'ignore': [0, 1, -1] }],
                'no-empty': 'warn',
                'no-extra-semi': 'error',
                'no-irregular-whitespace': 'error',
                'no-multiple-empty-lines': ['error', { 'max': 2 }],
                'no-trailing-spaces': 'error',
                'object-curly-spacing': ['error', 'always'],
                'array-bracket-spacing': ['error', 'never'],
                'computed-property-spacing': ['error', 'never'],
                'space-before-function-paren': ['error', 'never'],
                'space-in-parens': ['error', 'never'],
                'space-infix-ops': 'error',
                'keyword-spacing': 'error',
                'brace-style': ['error', '1tbs'],
                'curly': ['error', 'all'],
                'eqeqeq': ['error', 'always'],
                'no-eval': 'error',
                'no-implied-eval': 'error',
                'no-new-func': 'error',
                'no-script-url': 'error',
                'no-alert': 'warn',
                'no-confirm': 'warn',
                'no-prompt': 'warn',
                'no-await-in-loop': 'warn',
                'no-return-await': 'error',
                'prefer-promise-reject-errors': 'error',
                'require-await': 'error',
                'valid-jsdoc': 'warn',
                'no-invalid-this': 'error',
                'no-throw-literal': 'error',
                'prefer-rest-params': 'error',
                'prefer-spread': 'error'
            }
        };
    }

    getDefaultPrettierConfig() {
        return {
            semi: true,
            singleQuote: true,
            tabWidth: 2,
            useTabs: false,
            trailingComma: 'none',
            printWidth: 100,
            bracketSpacing: true,
            arrowParens: 'avoid',
            endOfLine: 'lf',
            quoteProps: 'as-needed',
            jsxSingleQuote: true,
            bracketSameLine: false,
            proseWrap: 'preserve',
            htmlWhitespaceSensitivity: 'css',
            embeddedLanguageFormatting: 'auto'
        };
    }

    initializeRules() {
        return {
            // Indentation rules
            indent: {
                check: (line, config) => {
                    const expectedIndent = config.indent || 2;
                    const actualIndent = line.match(/^(\s*)/)[1].length;
                    return actualIndent % expectedIndent === 0;
                },
                fix: (line, config) => {
                    const expectedIndent = config.indent || 2;
                    const content = line.trim();
                    const indentLevel = Math.floor(line.match(/^(\s*)/)[1].length / expectedIndent);
                    return ' '.repeat(indentLevel * expectedIndent) + content;
                }
            },

            // Semicolon rules
            semi: {
                check: (line, config) => {
                    if (line.trim() === '' || line.trim().startsWith('//') || 
                        line.trim().endsWith('{') || line.trim().endsWith('}') ||
                        line.trim().startsWith('*')) return true;
                    
                    return line.trim().endsWith(';');
                },
                fix: (line) => {
                    if (line.trim() === '' || line.trim().startsWith('//') || 
                        line.trim().endsWith('{') || line.trim().endsWith('}') ||
                        line.trim().startsWith('*')) return line;
                    
                    return line.trim() + ';';
                }
            },

            // Quote rules
            quotes: {
                check: (line, config) => {
                    const quoteType = config.quotes === 'single' ? "'" : '"';
                    const otherQuote = config.quotes === 'single' ? '"' : "'";
                    return !line.includes(otherQuote) || line.includes(quoteType);
                },
                fix: (line, config) => {
                    const quoteType = config.quotes === 'single' ? "'" : '"';
                    const otherQuote = config.quotes === 'single' ? '"' : "'";
                    return line.replace(new RegExp(otherQuote, 'g'), quoteType);
                }
            },

            // Line length rules
            'max-len': {
                check: (line, config) => {
                    const maxLength = config['max-len'] || 100;
                    return line.length <= maxLength;
                },
                fix: (line, config) => {
                    const maxLength = config['max-len'] || 100;
                    if (line.length <= maxLength) return line;
                    
                    // Try to break at logical points
                    const breakPoints = [',', '&&', '||', '+', '-', '=', '=>'];
                    for (let i = maxLength; i > 0; i--) {
                        if (breakPoints.includes(line[i])) {
                            const before = line.substring(0, i + 1);
                            const after = line.substring(i + 1).trim();
                            const indent = ' '.repeat(4);
                            return before + '\n' + indent + after;
                        }
                    }
                    
                    // Force break if no good break point
                    return line.substring(0, maxLength) + '\n' + ' '.repeat(4) + line.substring(maxLength);
                }
            },

            // Trailing spaces
            'no-trailing-spaces': {
                check: (line) => {
                    return !line.endsWith(' ') && !line.endsWith('\t');
                },
                fix: (line) => {
                    return line.trimEnd();
                }
            },

            // Empty lines
            'no-multiple-empty-lines': {
                check: (lines, index, config) => {
                    const maxEmpty = config['no-multiple-empty-lines'] || 2;
                    if (lines[index].trim() !== '') return true;
                    
                    let emptyCount = 0;
                    for (let i = index; i >= 0 && lines[i].trim() === ''; i--) {
                        emptyCount++;
                    }
                    
                    return emptyCount <= maxEmpty;
                },
                fix: (lines, index, config) => {
                    const maxEmpty = config['no-multiple-empty-lines'] || 2;
                    if (lines[index].trim() !== '') return lines;
                    
                    let emptyCount = 0;
                    let startIndex = index;
                    
                    for (let i = index; i >= 0 && lines[i].trim() === ''; i--) {
                        emptyCount++;
                        startIndex = i;
                    }
                    
                    if (emptyCount > maxEmpty) {
                        const newLines = [...lines];
                        const toRemove = emptyCount - maxEmpty;
                        newLines.splice(startIndex, toRemove);
                        return newLines;
                    }
                    
                    return lines;
                }
            }
        };
    }

    initializeFormatter() {
        return {
            format: (code, config = this.prettierConfig) => {
                let formatted = code;
                
                // Apply formatting rules
                formatted = this.applyIndentation(formatted, config);
                formatted = this.applySemicolons(formatted, config);
                formatted = this.applyQuotes(formatted, config);
                formatted = this.applyLineLength(formatted, config);
                formatted = this.applyTrailingSpaces(formatted);
                formatted = this.applyEmptyLines(formatted, config);
                
                return formatted;
            },

            formatSelection: (selection, config = this.prettierConfig) => {
                return this.format(selection, config);
            }
        };
    }

    setupRealTimeLinting() {
        if (this.ide.editor) {
            this.ide.editor.on('change', () => {
                this.scheduleLinting();
            });
        }
    }

    setupAutoFormatting() {
        if (this.ide.editor) {
            this.ide.editor.on('beforeSave', () => {
                if (this.ide.settings && this.ide.settings.formatOnSave) {
                    this.formatDocument();
                }
            });
        }
    }

    scheduleLinting() {
        clearTimeout(this.lintingTimeout);
        this.lintingTimeout = setTimeout(() => {
            this.lintCurrentCode();
        }, 1000); // Debounce for 1 second
    }

    lintCurrentCode() {
        if (!this.ide.editor) return;
        
        const code = this.ide.editor.getValue();
        const language = this.detectLanguage();
        
        if (!code.trim() || language !== 'javascript') return;
        
        const issues = this.runESLint(code);
        this.displayLintingIssues(issues);
    }

    runESLint(code) {
        const issues = [];
        const lines = code.split('\n');
        
        lines.forEach((line, lineNumber) => {
            Object.entries(this.rules).forEach(([ruleName, rule]) => {
                if (!rule.check(line, this.eslintConfig.rules)) {
                    issues.push({
                        rule: ruleName,
                        severity: 'error',
                        message: this.getRuleMessage(ruleName),
                        line: lineNumber + 1,
                        column: 0,
                        fixable: !!rule.fix
                    });
                }
            });
        });
        
        return issues;
    }

    getRuleMessage(ruleName) {
        const messages = {
            'indent': 'Incorrect indentation',
            'semi': 'Missing semicolon',
            'quotes': 'Incorrect quote style',
            'max-len': 'Line too long',
            'no-trailing-spaces': 'Trailing spaces found',
            'no-multiple-empty-lines': 'Too many empty lines'
        };
        
        return messages[ruleName] || `ESLint rule violation: ${ruleName}`;
    }

    displayLintingIssues(issues) {
        // Clear previous issues
        this.clearLintingMarkers();
        
        // Add new markers
        issues.forEach(issue => {
            this.addLintingMarker(issue);
        });
    }

    clearLintingMarkers() {
        if (this.ide.editor && this.ide.editor.clearGutter) {
            this.ide.editor.clearGutter('eslint-markers');
        }
    }

    addLintingMarker(issue) {
        if (this.ide.editor && this.ide.editor.setGutterMarker) {
            const marker = document.createElement('div');
            marker.className = `eslint-marker ${issue.severity}`;
            marker.title = `${issue.rule}: ${issue.message}`;
            marker.textContent = issue.severity === 'error' ? '✗' : '⚠';
            
            this.ide.editor.setGutterMarker(issue.line - 1, 'eslint-markers', marker);
        }
    }

    formatDocument() {
        if (!this.ide.editor) return;
        
        const code = this.ide.editor.getValue();
        const formatted = this.formatter.format(code);
        
        if (formatted !== code) {
            this.ide.editor.setValue(formatted);
            this.ide.showSuccess('Document formatted with Prettier');
        }
    }

    formatSelection() {
        if (!this.ide.editor) return;
        
        const selection = this.ide.editor.getSelection();
        if (!selection) return;
        
        const formatted = this.formatter.formatSelection(selection);
        
        if (formatted !== selection) {
            this.ide.editor.replaceSelection(formatted);
            this.ide.showSuccess('Selection formatted with Prettier');
        }
    }

    fixAutoFixableIssues() {
        if (!this.ide.editor) return;
        
        const code = this.ide.editor.getValue();
        const lines = code.split('\n');
        let fixed = false;
        
        const newLines = lines.map((line, index) => {
            let newLine = line;
            
            Object.entries(this.rules).forEach(([ruleName, rule]) => {
                if (rule.fix && !rule.check(line, this.eslintConfig.rules)) {
                    newLine = rule.fix(line, this.eslintConfig.rules);
                    fixed = true;
                }
            });
            
            return newLine;
        });
        
        if (fixed) {
            const fixedCode = newLines.join('\n');
            this.ide.editor.setValue(fixedCode);
            this.ide.showSuccess('Auto-fixable issues resolved');
        } else {
            this.ide.showInfo('No auto-fixable issues found');
        }
    }

    // Formatting helper methods
    applyIndentation(code, config) {
        const lines = code.split('\n');
        const indentSize = config.tabWidth || 2;
        const useTabs = config.useTabs || false;
        const indent = useTabs ? '\t' : ' '.repeat(indentSize);
        
        let indentLevel = 0;
        
        return lines.map(line => {
            const trimmed = line.trim();
            if (!trimmed) return '';
            
            // Decrease indent for closing braces
            if (trimmed === '}' || trimmed.startsWith('}')) {
                indentLevel = Math.max(0, indentLevel - 1);
            }
            
            const indentedLine = indent.repeat(indentLevel) + trimmed;
            
            // Increase indent for opening braces
            if (trimmed.endsWith('{') && !trimmed.startsWith('//')) {
                indentLevel++;
            }
            
            return indentedLine;
        }).join('\n');
    }

    applySemicolons(code, config) {
        if (!config.semi) return code;
        
        const lines = code.split('\n');
        
        return lines.map(line => {
            const trimmed = line.trim();
            if (trimmed === '' || trimmed.startsWith('//') || 
                trimmed.startsWith('*') || trimmed.startsWith('/*') ||
                trimmed.endsWith('{') || trimmed.endsWith('}') ||
                trimmed.endsWith(';') || trimmed.endsWith(',') ||
                trimmed.startsWith('import ') || trimmed.startsWith('export ') ||
                trimmed.includes('function') && trimmed.endsWith('{')) {
                return line;
            }
            
            return line + ';';
        }).join('\n');
    }

    applyQuotes(code, config) {
        if (!config.singleQuote) return code;
        
        // Simple quote replacement - more sophisticated logic could be added
        return code.replace(/"/g, "'");
    }

    applyLineLength(code, config) {
        const maxLength = config.printWidth || 100;
        const lines = code.split('\n');
        
        return lines.map(line => {
            if (line.length <= maxLength) return line;
            
            // Try to break at logical points
            const breakPoints = [',', '&&', '||', '+', '-', '=', '=>'];
            
            for (let i = maxLength; i > 0; i--) {
                if (breakPoints.includes(line[i])) {
                    const before = line.substring(0, i + 1);
                    const after = line.substring(i + 1).trim();
                    const indent = ' '.repeat(4);
                    return before + '\n' + indent + after;
                }
            }
            
            // Force break if no good break point
            return line.substring(0, maxLength) + '\n' + ' '.repeat(4) + line.substring(maxLength);
        }).join('\n');
    }

    applyTrailingSpaces(code) {
        return code.split('\n').map(line => line.trimEnd()).join('\n');
    }

    applyEmptyLines(code, config) {
        const lines = code.split('\n');
        const maxEmpty = 2;
        const result = [];
        let emptyCount = 0;
        
        lines.forEach(line => {
            if (line.trim() === '') {
                emptyCount++;
                if (emptyCount <= maxEmpty) {
                    result.push(line);
                }
            } else {
                emptyCount = 0;
                result.push(line);
            }
        });
        
        return result.join('\n');
    }

    detectLanguage() {
        if (!this.ide.editor) return 'javascript';
        
        const mode = this.ide.editor.getOption('mode');
        if (typeof mode === 'string') {
            return mode;
        }
        
        return 'javascript';
    }

    // Configuration management
    updateESLintConfig(config) {
        this.eslintConfig = { ...this.eslintConfig, ...config };
        this.ide.showSuccess('ESLint configuration updated');
    }

    updatePrettierConfig(config) {
        this.prettierConfig = { ...this.prettierConfig, ...config };
        this.ide.showSuccess('Prettier configuration updated');
    }

    getESLintConfig() {
        return this.eslintConfig;
    }

    getPrettierConfig() {
        return this.prettierConfig;
    }

    // Export configurations
    exportESLintConfig() {
        const config = JSON.stringify(this.eslintConfig, null, 2);
        this.downloadFile(config, '.eslintrc.json', 'application/json');
        this.ide.showSuccess('ESLint configuration exported');
    }

    exportPrettierConfig() {
        const config = JSON.stringify(this.prettierConfig, null, 2);
        this.downloadFile(config, '.prettierrc', 'application/json');
        this.ide.showSuccess('Prettier configuration exported');
    }

    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Public API
    getLintingIssues() {
        if (!this.ide.editor) return [];
        
        const code = this.ide.editor.getValue();
        return this.runESLint(code);
    }

    getFormattedCode() {
        if (!this.ide.editor) return '';
        
        const code = this.ide.editor.getValue();
        return this.formatter.format(code);
    }

    isFormattingEnabled() {
        return this.ide.settings && this.ide.settings.formatOnSave;
    }

    toggleFormatting() {
        if (!this.ide.settings) {
            this.ide.settings = {};
        }
        
        this.ide.settings.formatOnSave = !this.ide.settings.formatOnSave;
        this.ide.showInfo(`Format on save ${this.ide.settings.formatOnSave ? 'enabled' : 'disabled'}`);
    }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ESLintPrettierIntegration;
}
