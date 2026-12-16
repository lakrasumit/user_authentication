import express from 'express';
import cors from 'cors';
import userModel from './src/models/userModel.js';
import connectDb from './src/config/db.js';

const app = express();

const User = userModel;

app.use(cors());
app.use(express.json());
connectDb();


app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    } 

    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    return res.status(200).json({
      message: 'Login successful',
      user: { name: user.name, email: user.email }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


app.post('/api/register', async (req, res) => {

    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email});

        if (existingUser) {
            console.log("User already Exist");
            return res.status(400).json({ message: 'User already exist' });
        }
        
        const newUser = new User({
            name, email, password 
        });

        await newUser.save();

        return res.status(201).json({ message: 'User created successfully' });



    } catch (error) {
        console.error('Error saving user');
        return res.status(500).json({ message: 'Server error', error: error.message });

    }

})

app.listen('5000', () => console.log(`🚀 Server running on port 5000`));
