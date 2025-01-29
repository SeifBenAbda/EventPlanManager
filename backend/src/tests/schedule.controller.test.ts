import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { insertTestUser, insertTestSchedule } from '../../lib/insertTestData';
import { Db } from 'mongodb';
import { initializeSocket } from '../../lib/socket';
import { io as ClientSocket, Socket } from "socket.io-client";
import { AddressInfo } from 'net';

dotenv.config();

process.env.NODE_ENV = 'test'; 

function deleteTestUser(db: Db) {
    db.collection('users').deleteMany({});
}

function deleteTestSchedule(db: Db) {
    db.collection('schedules').deleteMany({});
}

describe('Schedule Controller', () => {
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
        insertTestSchedule(db);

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
        deleteTestSchedule(db);

        // Close connection
        await client.close();
        clientSocket.close();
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

    test('should get all schedules', async () => {
        const response = await agent.get('/schedules').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.schedules).toBeDefined();
    });

    test('should get schedule by id', async () => {
        const response = await agent.get('/schedules/6752cfa13e3dd6ae1cc756ee').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.schedule).toBeDefined();
    });

    test('should get all schedules by user id', async () => {
        const response = await agent.get('/schedules/user/6752cfa13e3dd5ae1cc756ed').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.schedules).toBeDefined();
        expect(response.body.schedules.length).toBe(2);
    });

    test('should create schedule', async () => {
        const response = await agent.post('/schedules').send({
            participants: ['6752cfa13e3dd5ae1cc756ed'],
            title: 'test',
            description: 'testing',
            start_time: '2022-01-01',
            end_time: '2022-02-01',
            location: 'here'
        }).set('Cookie', cookie);
        expect(response.status).toBe(201);
        expect(response.body.schedule).toBeDefined();
    });

    test('should update schedule', async () => {
        const response = await agent.put('/schedules/6752cfa13e3dd6ae1cc756ee').send({
            participants: ['6752cfa13e3dd5ae1cc756ed'],
            title: 'test',
            description: 'testing',
            start_time: '2022-01-01',
            end_time: '2022-02-01',
            location: 'here'
        }).set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.schedule).toBeDefined();
        expect(response.body.schedule.participants.length).toBe(1);
    });

    test('should delete schedule', async () => {
        const response = await agent.delete('/schedules/6752cfa13e3dd6ae1cc756ee').set('Cookie', cookie);
        expect(response.status).toBe(204);
    });
});