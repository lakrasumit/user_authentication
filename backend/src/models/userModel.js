import mongoose from "mongoose";

const userLogin = new mongoose.Schema({
    name: String,
    email: String,
    password: String,

});

export default mongoose.model('User', userLogin);
