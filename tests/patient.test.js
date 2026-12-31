const request = require('supertest');
const app = require('../app');
const { sequelize, Patient } = require('../models');
const jwt = require('jsonwebtoken');

const fakeToken = jwt.sign({ id: 1 }, process.env.JWT_SECRET, {expiresIn: '1h'});
const VALID_CPF = '52998224725';

describe('Patient endpoints', () => {
    beforeAll(async () => {
        await Patient.destroy({ where: { cpf: VALID_CPF }, force: true });
    });

    afterAll(async () => {
        await sequelize.close();
    });

    test('GET /patients without token should return 401', async () => {
        const response = await request(app).get('/patients');
        expect(response.status).toBe(401);
    });

    test('POST /patients with valid data should return 201', async () => {
        const response = await request(app)
            .post('/patients')
            .set('Authorization', `Bearer ${fakeToken}`)
            .send({ name: 'Test Patient', cpf: VALID_CPF });
            
        expect(response.status).toBe(201);
        expect(response.body.name).toBe('Test Patient');
    });

    test('POST /patient without name should return 400', async () => {
        const response = await request(app)
            .post('/patients')
            .set('Authorization', `Bearer ${fakeToken}`)
            .send({ cpf: '55566677788' });
        
        expect(response.status).toBe(400);    
    });
});

