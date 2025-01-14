import { ObjectId } from 'mongodb';
import { Db } from 'mongodb';

const user1 = {
    _id: new ObjectId('6752cfa13e3dd6ae1cc756ec'),
    username: 'admin',
    password: '$2a$12$gW.xJoEa4lgWclFinAqxj.1Z4diLGA.907wH75G.bNu.q02wlFn/a',
    role: 'admin'
};

const user2 = {
    _id: new ObjectId('6752cfa13e3dd5ae1cc756ed'),
    username: 'user',
    password: '$2a$12$YqBsuGt.vE3bfbXL5QF61uGRj6TWVQlAtNH3c5dfNEMB9DBxGMgVq',
    role: 'user'
}

const schedule1 = {
    _id: new ObjectId('6752cfa13e3dd6ae1cc756ee'),
    participants: [user1, user2],
    title: "test",
    description: "testing",
    startTime: "2022-01-01",
    endTime: "2022-02-01",
    location: "here",
    createdBy: 'admin'
}

const schedule2 = {
    _id: new ObjectId('6752cfa13e3dd6ae1cc756ef'),
    participants: [user2],
    title: "test",
    description: "testing",
    startTime: "2022-01-01",
    endTime: "2022-02-01",
    location: "here",
    createdBy: 'admin'
}

const ticket1 = {
    _id: new ObjectId('678272aed9ef769ba927ebab'),
    title: "test",
    description: "testing",
    status: "open",
    created_by: user1,
    assigned_at: user2
}

const ticket2 = {
    _id: new ObjectId('678272aed9ef769ba927ebac'),
    title: "test",
    description: "testing",
    status: "closed",
    created_by: user1,
    assigned_at: user2
}

export function insertTestUser(db: Db) {
    db.collection('users').insertMany([ user1, user2 ]);
}

export function insertTestSchedule(db: Db) {
    db.collection('schedules').insertMany([ schedule1, schedule2 ]);
}

export function insertTestTicket(db: Db) {
    db.collection('tickets').insertMany([ ticket1, ticket2 ]);
}