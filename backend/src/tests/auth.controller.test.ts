import request from 'supertest';
import app from '../../lib/appTest'
import getClientPromise from '../../lib/mongodb';
import { Server } from 'http';
import dotenv from 'dotenv';
import { insertTestUser } from '../../lib/insertTestData';
import { Db } from 'mongodb';

function deleteTestUser(db: Db) {
    db.collection('users').deleteMany({});
}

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
        await client.connect();
        const db = client.db('FWE-Project-Test');

        // Insert a user to the database
        insertTestUser(db);
    });

    afterEach(async () => {
        const client = await getClientPromise();
        const db = client.db('FWE-Project-Test');

        // Delete all users from the database
        deleteTestUser(db);

        // Close the database connection
        await client.close();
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