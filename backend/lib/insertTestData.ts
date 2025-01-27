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
    participants: [user1._id, user2._id],
    title: "test",
    description: "testing",
    start_time: "2022-01-01",
    end_time: "2022-02-01",
    location: "here",
    created_by: '6752cfa13e3dd6ae1cc756ec'
}

const schedule2 = {
    _id: new ObjectId('6752cfa13e3dd6ae1cc756ef'),
    participants: [user2._id],
    title: "test",
    description: "testing",
    start_time: "2022-01-01",
    end_time: "2022-02-01",
    location: "here",
    created_by: '6752cfa13e3dd6ae1cc756ec'
}

const ticket1 = {
    _id: new ObjectId('678272aed9ef769ba927ebab'),
    title: "test",
    description: "testing",
    status: "open",
    created_by: user1._id,
    assigned_at: null
}

const ticket2 = {
    _id: new ObjectId('678272aed9ef769ba927ebac'),
    title: "test",
    description: "testing",
    status: "closed",
    created_by: user1._id,
    assigned_at: null
}

const message1 = {
    _id: new ObjectId('678272aed9ef769ba927ebad'),
    ticket: ticket1._id,
    sender: user1._id,
    message: "test",
    created_at: new Date()
}

const message2 = {
    _id: new ObjectId('678272aed9ef769ba927ebae'),
    ticket: ticket1._id,
    sender: user1._id,
    message: "test1",
    created_at: new Date()
}

const message3 = {
    _id: new ObjectId('678272aed9ef769ba927ebaf'),
    ticket: ticket2._id,
    sender: user2._id,
    message: "test2",
    created_at: new Date()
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

export function insertTestMessage(db: Db) {
    db.collection('messages').insertMany([ message1, message2, message3 ]);
}