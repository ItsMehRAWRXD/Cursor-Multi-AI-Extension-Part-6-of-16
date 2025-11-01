class AWSDependencyMapper {
    constructor(ide) {
        this.ide = ide;
        this.dependencies = [];
        this.initialize();
    }

    initialize() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                e.preventDefault();
                this.toggleDependencyMapper();
            }
        });
    }

    async analyzeCode(code) {
        this.dependencies = [];
        
        const awsPatterns = [
            { pattern: /new S3\(/, service: 'S3' },
            { pattern: /new Lambda\(/, service: 'Lambda' },
            { pattern: /new DynamoDB\(/, service: 'DynamoDB' },
            { pattern: /new EC2\(/, service: 'EC2' },
            { pattern: /new RDS\(/, service: 'RDS' },
            { pattern: /new SNS\(/, service: 'SNS' },
            { pattern: /new SQS\(/, service: 'SQS' }
        ];
        
        awsPatterns.forEach(({ pattern, service }) => {
            if (pattern.test(code)) {
                this.dependencies.push({ service, type: 'AWS SDK' });
            }
        });
        
        return this.dependencies;
    }

    toggleDependencyMapper() {
        const panel = document.getElementById('dependency-panel');
        
        if (panel) {
            panel.remove();
        } else {
            this.showDependencyPanel();
        }
    }

    showDependencyPanel() {
        const code = this.ide.editor ? this.ide.editor.getValue() : '';
        this.analyzeCode(code);
        
        const panel = document.createElement('div');
        panel.id = 'dependency-panel';
        panel.className = 'dependency-panel';
        panel.innerHTML = `
            <div class="dependency-content">
                <h3>AWS Dependencies</h3>
                <div class="dependency-list">
                    ${this.dependencies.length > 0 
                        ? this.dependencies.map(d => `
                            <div class="dependency-item">
                                <span>${d.service}</span>
                                <span>${d.type}</span>
                            </div>
                        `).join('')
                        : '<p>No AWS dependencies found</p>'
                    }
                </div>
                <button class="close-dependency">Close</button>
            </div>
        `;
        
        document.body.appendChild(panel);
        
        panel.querySelector('.close-dependency').addEventListener('click', () => {
            panel.remove();
        });
    }
}
