import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { ObjectId } from 'mongodb';

dotenv.config();

process.env.NODE_ENV = 'test';

describe('User Controller', () => {
    let agent: request.SuperTest<request.Test>;
    let server: Server;
    let cookie: string;

    beforeEach(async () => {
        server = app.listen();
        agent = request.agent(server) as unknown as request.SuperTest<request.Test>;

        const client = await getClientPromise();
        const db = client.db('FWE-Project-Test');
        await db.collection('users').insertMany([
            {
            _id: new ObjectId('6752cfa13e3dd6ae1cc756ec'),
            username: 'admin',
            password: '$2a$12$gW.xJoEa4lgWclFinAqxj.1Z4diLGA.907wH75G.bNu.q02wlFn/a',
            role: 'admin'
            },
        ]);

        const response = await agent.post('/auth/login').send({
            username: 'admin',
            password: 'admin123'
        });
        cookie = response.headers['set-cookie'][0];
    });

    afterEach(async () => {
        const client = await getClientPromise();
        const db = client.db('FWE-Project-Test');
        await db.collection('users').deleteMany({});
        await client.close();
        server.close();
    });

    test('should get users', async () => {
        const response = await agent.get('/users').set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.users).toBeDefined();
    });

    // test('should get user by id', async () => {
    //     const response = await agent.get('/users/6752cfa13e3dd6ae1cc756ec').set('Cookie', cookie);
    //     expect(response.status).toBe(200);
    //     expect(response.body.user).toBeDefined();
    // });

    // test('update user', async () => {
    //     const response = await agent.put('/users/616d6c1b8b1e6c1b3e8f3e6a').send({
    //         username: 'admin',
    //         password: 'admin123',
    //         role: 'admin'
    //     }).set('Cookie', cookie);
    //     expect(response.status).toBe(200);
    //     expect(response.body.user).toBeDefined();
    // });

    // test('delete user', async () => {
    //     const response = await agent.delete('/users/616d6c1b8b1e6c1b3e8f3e6a').set('Cookie', cookie);
    //     expect(response.status).toBe(200);
    //     expect(response.body.user).toBeDefined();
    // });
});