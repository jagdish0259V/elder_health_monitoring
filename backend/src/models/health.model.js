import mongoose from "mongoose";

const healthSchema = new mongoose.Schema({
     patientId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        heartRate: {
            type: Number,
            required: true
        },
        oxygenLevel: {
            type: Number,
            required: true
        },
        bloodPressure: {
            systolic: Number,
            diastolic: Number
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }, {
        timestamps: true
});
    
export default mongoose.model("Health", healthSchema);