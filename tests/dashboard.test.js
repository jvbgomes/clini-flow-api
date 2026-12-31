const request = require('supertest');
const app = require('../app');
const { sequelize, Patient, Appointment } = require('../models');
const jwt = require('jsonwebtoken');

const fakeToken = jwt.sign({ id: 1 }, process.env.JWT_SECRET, { expiresIn: '1h' });

describe('Dashboard endpoints', () => {
    beforeAll(async () => {
        await sequelize.sync({ force: true });
        const patient = await Patient.create({ name: 'Dashboard Patient', cpf: '52998224725' });
        await Appointment.create({ patientId: patient.id, date: '2027-01-10T13:00:00Z' });
    });

    afterAll(async () => {
        await sequelize.close();
    });

    test('GET /dashboard/stats labels a January appointment as January when the server is behind UTC', async () => {
        const response = await request(app)
            .get('/dashboard/stats')
            .set('Authorization', `Bearer ${fakeToken}`);

        expect(response.status).toBe(200);
        expect(response.body.monthlyData).toEqual([{ month: 'jan. de 27', count: 1 }]);
    });
});
