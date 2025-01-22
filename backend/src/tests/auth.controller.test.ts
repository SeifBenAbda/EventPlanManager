import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { ObjectId } from 'mongodb';

dotenv.config();

process.env.NODE_ENV = 'test';

describe('Auth Controller', () => {
    let agent: request.SuperTest<request.Test>;
    let server: Server;

    beforeEach(async () => {
        // Start the server and create a request agent
        server = app.listen();
        agent = request.agent(server) as unknown as request.SuperTest<request.Test>;

        // Insert a user to the database
        const client = await getClientPromise();
            const db = client.db('FWE-Project-Test');
            await db.collection('users').insertMany([{
                _id: new ObjectId('6752cfa13e3dd6ae1cc756ec'),
                username: 'admin',
                password: '$2a$12$gW.xJoEa4lgWclFinAqxj.1Z4diLGA.907wH75G.bNu.q02wlFn/a',
                role: 'admin'
            }]);
    });

    afterEach(async () => {
        const client = await getClientPromise();
        const db = client.db('FWE-Project-Test');

        // Delete all users from the database
        await db.collection('users').deleteMany({});

        // Close the database connection
        await client.close();

        // Close the server connection
        server.close();
    });

    it('should login and return 200', async () => {
        const response = await agent.post('/auth/login').send({
            username: 'admin',
            password: 'admin123'
        });
        expect(response.status).toBe(200);
        expect(response.body._id).toBeDefined();
    })
});