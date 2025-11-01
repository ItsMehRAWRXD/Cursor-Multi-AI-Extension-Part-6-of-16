const request = require('supertest');
const express = require('express');

describe('API Integration Tests', () => {
    let app;

    beforeAll(() => {
        app = require('../../server/basic-server');
    });

    test('GET /api/health returns healthy status', async () => {
        const response = await request(app).get('/api/health');
        expect(response.status).toBe(200);
        expect(response.body.status).toBe('healthy');
    });

    test('GET /api/status returns server info', async () => {
        const response = await request(app).get('/api/status');
        expect(response.status).toBe(200);
        expect(response.body.server).toBe('Amazon Q IDE');
        expect(response.body.version).toBe('1.0.0');
    });

    test('GET /api/panels returns panel list', async () => {
        const response = await request(app).get('/api/panels');
        expect(response.status).toBe(200);
        expect(response.body.panels).toBeInstanceOf(Array);
        expect(response.body.panels.length).toBeGreaterThan(0);
    });

    test('POST /api/chat/message echoes message', async () => {
        const response = await request(app)
            .post('/api/chat/message')
            .send({ message: 'test', provider: 'amazonq' });
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test('GET /api/files returns file list', async () => {
        const response = await request(app).get('/api/files');
        expect(response.status).toBe(200);
        expect(response.body.files).toBeInstanceOf(Array);
    });
});
