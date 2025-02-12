import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { insertTestUser, insertTestTicket } from '../../lib/insertTestData';
import { Db } from 'mongodb';
import { initializeSocket } from '../../lib/socket';
import { io as ClientSocket, Socket } from "socket.io-client";
import { AddressInfo } from 'net';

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
    let clientSocket: Socket;
    let cookie: string;

    beforeAll(async () => {
        server = app.listen();
        initializeSocket(server);
        agent = request.agent(server) as unknown as request.SuperTest<request.Test>;

        const client = await getClientPromise();
        await client.connect();
        const db = client.db('FWE-Project-Test');

        // Insert test data
        insertTestUser(db);
        insertTestTicket(db);

        // Mock login
        const response = await agent.post('/auth/login').send({
            username: 'admin',
            password: 'admin123'
        });
        cookie = response.headers['set-cookie'][0];
    });

    afterAll(async () => {
        const client = await getClientPromise();
        await client.connect();
        const db = client.db('FWE-Project-Test');
        
        // Delete test data
        deleteTestUser(db);
        deleteTestTicket(db);

        // Close connection
        await client.close();
        server.close();
    });

    beforeEach((done) => {
        const serverAddress = `http://localhost:${(server.address() as AddressInfo).port}`;
        clientSocket = ClientSocket(serverAddress);
        clientSocket.on("connect", done);
    });
      
      // Close the client socket after each test
    afterEach(() => {
        if (clientSocket.connected) {
          clientSocket.disconnect();
        }
    });

    test('should get all tickets', async () => {
        const response = await agent.get('/tickets').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.tickets).toBeDefined();
        expect(response.body.tickets.length).toBe(2);
    });

    test('should get ticket by id', async () => {
        const response = await agent.get('/tickets/678272aed9ef769ba927ebab').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.ticket).toBeDefined();
        expect(response.body.ticket.title).toBe('test');
    });

    test('should get all tickets by user id', async () => {
        const response = await agent.get('/tickets/user/6752cfa13e3dd6ae1cc756ec').set('Cookie', cookie);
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
        expect(response.body.ticket).toBeDefined();
        expect(response.body.ticket.title).toBe("test");
    });

    test('should update ticket with new assigned admin', async () => {
        const response = await agent.put('/tickets/678272aed9ef769ba927ebab').send({
            assigned_at: '6752cfa13e3dd6ae1cc756ec'
        }).set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.ticket).toBeDefined();
        expect(response.body.ticket.assigned_at).toBe('6752cfa13e3dd6ae1cc756ec');
    });
});