import express from 'express';
import diagnoseRouter from './routes/diagnosesRoutes'
import patientRouter from './routes/patientsRoutes'
import cors from 'cors';


const app = express();
app.use(express.json());
app.use(cors())

const PORT = 4000;

app.use('/api/diagnosis', diagnoseRouter)
app.use('/api/patients', patientRouter)

app.get('/health', (_req, res) => {
    res.send('ok')
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});