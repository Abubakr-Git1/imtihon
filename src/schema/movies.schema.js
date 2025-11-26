import { model, Schema } from "mongoose";

const moviesSchema = new Schema ({
    title: { type: String, unique: true, require: true},
    description: { type: String },
    language: { type: String, enum: ['uz', "ru", "en"]},
    genre: { type: String, enum: ["comedy", "action", "drama", "animation"]}
}, {
    timestamps: true,
    versionKey: false
})


export default model('Movies', moviesSchema)