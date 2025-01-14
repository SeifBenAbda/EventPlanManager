import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { insertTestUser, insertTestSchedule } from '../../lib/insertTestData';
import { Db } from 'mongodb';

dotenv.config();

process.env.NODE_ENV = 'test';

function deleteTestUser(db: Db) {
    db.collection('users').deleteMany({});
}

function deleteTestSchedule(db: Db) {
    db.collection('schedules').deleteMany({});
}

describe('User Controller', () => {
    let agent: request.SuperTest<request.Test>;
    let server: Server;
    let cookie: string;

    beforeEach(async () => {
        server = app.listen();
        agent = request.agent(server) as unknown as request.SuperTest<request.Test>;

        const client = await getClientPromise();
        await client.connect();
        const db = client.db('FWE-Project-Test');

        // Insert test data
        insertTestUser(db);
        insertTestSchedule(db);

        // Mock login
        const response = await agent.post('/auth/login').send({
            username: 'admin',
            password: 'admin123'
        });
        cookie = response.headers['set-cookie'][0];
    });

    afterEach(async () => {
        const client = await getClientPromise();
            await client.connect();
            const db = client.db('FWE-Project-Test');
        
            // Delete test data
            deleteTestUser(db);
            deleteTestSchedule(db);
        
            // Close connection
            await client.close();
            server.close();
    });

    test('should get all users', async () => {
        const response = await agent.get('/users').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.users).toBeDefined();
        expect(response.body.users.length).toBe(2);
    });

    test('should get user by id', async () => {
        const response = await agent.get('/users/6752cfa13e3dd6ae1cc756ec').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.user).toBeDefined();
    });

    test('create user', async () => {
        const response = await agent.post('/users').send({
            username: 'test',
            password: 'test123',
            role: 'user'
        }).set('Cookie', cookie);
        expect(response.status).toBe(201);
        expect(response.body.user).toBeDefined();
    });

    test('update user', async () => {
        const response = await agent.put('/users/6752cfa13e3dd6ae1cc756ec').send({
            username: 'admin',
            password: 'admin123',
            role: 'user'
        }).set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.user).toBeDefined();
        expect(response.body.user.role).toBe('user');
    });

    test('delete user', async () => {
        const response = await agent.delete('/users/6752cfa13e3dd6ae1cc756ec').set('Cookie', cookie);
        expect(response.status).toBe(204);
    });
});