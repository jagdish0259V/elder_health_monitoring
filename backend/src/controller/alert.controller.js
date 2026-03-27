import Alert from "../models/alert.model.js";

export const getAlerts = async (req, res) => {
  const alerts = await Alert.find();
  res.json(alerts);
};