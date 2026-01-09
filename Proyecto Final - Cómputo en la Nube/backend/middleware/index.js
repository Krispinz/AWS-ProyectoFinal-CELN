const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');

function configMiddleware(app){
    app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(session({ secret: '123456789', resave: false, saveUninitialized: false, cookie: { secure: false, httpOnly: true } }));
    app.use(passport.initialize());
    app.use(passport.session());
}

module.exports = configMiddleware;