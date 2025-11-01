class AlertManager {
    constructor() {
        this.thresholds = {
            errorRate: 5,
            responseTime: 1000,
            cpuUsage: 80,
            memoryUsage: 85
        };
        this.alerts = [];
    }

    checkMetrics(metrics) {
        const alerts = [];

        if (metrics.errorRate > this.thresholds.errorRate) {
            alerts.push({
                severity: 'high',
                type: 'error_rate',
                message: `Error rate ${metrics.errorRate.toFixed(2)}% exceeds threshold ${this.thresholds.errorRate}%`,
                value: metrics.errorRate
            });
        }

        if (metrics.avgResponseTime > this.thresholds.responseTime) {
            alerts.push({
                severity: 'medium',
                type: 'response_time',
                message: `Response time ${metrics.avgResponseTime}ms exceeds threshold ${this.thresholds.responseTime}ms`,
                value: metrics.avgResponseTime
            });
        }

        alerts.forEach(alert => this.triggerAlert(alert));
        return alerts;
    }

    triggerAlert(alert) {
        alert.timestamp = new Date().toISOString();
        this.alerts.push(alert);
        
        console.error(`[ALERT] ${alert.severity.toUpperCase()}: ${alert.message}`);
        
        this.sendToSNS(alert);
    }

    async sendToSNS(alert) {
        if (typeof window !== 'undefined') return;
        
        const AWS = require('aws-sdk');
        const sns = new AWS.SNS({ region: process.env.AWS_REGION || 'us-east-1' });
        
        const params = {
            TopicArn: process.env.SNS_TOPIC_ARN,
            Subject: `Amazon Q IDE Alert: ${alert.type}`,
            Message: JSON.stringify(alert, null, 2)
        };

        try {
            if (params.TopicArn) {
                await sns.publish(params).promise();
            }
        } catch (error) {
            console.error('Failed to send alert to SNS:', error);
        }
    }

    getAlerts(severity = null, limit = 50) {
        let filtered = this.alerts;
        if (severity) {
            filtered = this.alerts.filter(alert => alert.severity === severity);
        }
        return filtered.slice(-limit);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = AlertManager;
}
