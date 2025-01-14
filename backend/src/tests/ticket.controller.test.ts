import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { insertTestUser, insertTestTicket } from '../../lib/insertTestData';
import { Db } from 'mongodb';

dotenv.config();

process.env.NODE_ENV = 'test';

function deleteTestUser(db: Db) {
    db.collection('users').deleteMany({});
}

function deleteTestTicket(db: Db) {
    db.collection('tickets').deleteMany({});
}

describe('Ticker Controller', () => {
    let agent: request.SuperTest<request.Test>;
    let server: Server;
    let cookie: string;

    beforeEach(async () => {
        server = app.listen();
        agent = request.agent(server) as unknown as request.SuperTest<request.Test>;

        const client = await getClientPromise();
        await client.connect();
        const db = client.db('FWE-Project-Test');

        const countBefore = await db.collection('tickets').countDocuments();
        console.log('Tickets before insert:', countBefore);
        // Insert test data
        insertTestUser(db);
        insertTestTicket(db);
        const countAfter = await db.collection('tickets').countDocuments();
        console.log('Tickets after insert:', countAfter);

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

        const countBefore = await db.collection('tickets').countDocuments();
        console.log('Tickets before delete:', countBefore);
        // Delete test data
        deleteTestUser(db);
        deleteTestTicket(db);

        const countAfter = await db.collection('tickets').countDocuments();
        console.log('Tickets after delete:', countAfter);
        // Close connection
        await client.close();
        server.close();
    });

    test('should get all tickets', async () => {
        const response = await agent.get('/tickets').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.tickets).toBeDefined();
        expect(response.body.tickets.length).toBe(2);
    });

    test('should get all tickets by user id', async () => {
        const response = await agent.get('/tickets/6752cfa13e3dd6ae1cc756ec').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.tickets).toBeDefined();
        expect(response.body.tickets.length).toBe(2);
    });

    test('should create ticket', async () => {
        const response = await agent.post('/tickets').send({
            title: "test",
            description: "testing"
        }).set('Cookie', cookie);
        expect(response.status).toBe(201);
        expect(response.body.tickets).toBeDefined();
    });

    // test('should update ticket', async () => {
    //     const response = await agent.put('/tickets/678272aed9ef769ba927ebab').send({
    //         assigned_at: '6752cfa13e3dd6ae1cc756ec'
    //     }).set('Cookie', cookie);
    //     expect(response.status).toBe(200);
    //     expect(response.body.tickets).toBeDefined();
    // });
});