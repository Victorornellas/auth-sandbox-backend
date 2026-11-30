const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.post('/register', async (req, res) => {
    try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword });
    res.status(201).json({ message: 'Usuario criado com sucesso!' });
    } catch (err) {
        if(err.code === 11000){
            return res.status(400).json({ message: "Email já cadastrado" })
        }
        res.status(400).json({ message: "Erro ao cadastrar usuário" })
    }
});

router.post('/login', async (req, res) => {
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ message: "Email ou senha incorretos"})
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({ message: "Email ou senha incorretos"})
        } 
        res.json({ message: 'Login bem-sucedido', token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' }) });
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
});

router.get("/me", auth, async (req, res) =>{
    try {
        const user = await User.findById(req.user.id).select("-password")
        res.json(user)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
})

module.exports = router;