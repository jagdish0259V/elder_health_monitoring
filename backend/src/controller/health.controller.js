import Health from "../models/health.model.js";
import Alert from "../models/alert.model.js";
import { checkAlerts } from "../utils/checkAlerts.utils.js";

export const addHealthData = async (req, res) => {
  const data = req.body;

  const health = await Health.create(data);

  const alerts = checkAlerts(data);

  for (let alert of alerts) {
    await Alert.create({
      patientId: data.patientId,
      message: alert.message,
      type: alert.type
    });
  }

  res.json({ health, alerts });
};

export const getPatientData = async (req, res) => {
  const data = await Health.find({ patientId: req.params.id });
  res.json(data);
};