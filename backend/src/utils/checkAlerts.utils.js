export const checkAlerts = (data) => {
  let alerts = [];

  if (data.heartRate < 50 || data.heartRate > 110) {
    alerts.push({ message: "Abnormal Heart Rate", type: "warning" });
  }

  if (data.oxygenLevel < 92) {
    alerts.push({ message: "Critical Oxygen Level", type: "critical" });
  }

  if (
    data.bloodPressure.systolic > 140 ||
    data.bloodPressure.diastolic > 90
  ) {
    alerts.push({ message: "High Blood Pressure", type: "warning" });
  }

  return alerts;
};