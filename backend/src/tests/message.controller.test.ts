import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { insertTestUser, insertTestTicket, insertTestMessage } from '../../lib/insertTestData';
import { Db } from 'mongodb';

dotenv.config();

process.env.NODE_ENV = 'test';

function deleteTestUser(db: Db) {
    db.collection('users').deleteMany({});
}

function deleteTestTicket(db: Db) {
    db.collection('tickets').deleteMany({});
}

function deleteTestMessage(db: Db) {
    db.collection('messages').deleteMany({});
}

describe('Message Controller', () => {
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
        insertTestTicket(db);
        insertTestMessage(db);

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
        deleteTestTicket(db);
        deleteTestMessage(db);

        // Close connection
        await client.close();
        server.close();
    });

    test('should get all messages by ticket id', async () => {
        const response = await agent.get('/messages/ticket/678272aed9ef769ba927ebab').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.messages.length).toBe(2);
    });

    test('should create a message', async () => {
        const response = await agent.post('/messages/ticket/678272aed9ef769ba927ebab').set('Cookie', cookie).send({
            message: 'test'
        });
        expect(response.status).toBe(201);
    });
});