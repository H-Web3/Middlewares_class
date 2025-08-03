const express = require('express');
const app = express();
const ExpressError = require('./ExpressError.js');

// app.use('/random', (req, res, next) => {
//     console.log('I am only for random');
//     return next();
// })

//logger
// app.use((req, res, next) => {
//     req.time = new Date(Date.now()).toDateString();
//     console.log(req.method, req.hostname, req.path, req.time);
//     return next();
// });

const tokenCheck = (req, res, next) => {
    let {token} = req.query;
    if(token == 'give_access'){
        return next();
    }
        throw new ExpressError(401, 'ACCESS DENIED!');
};

app.get('/', (req, res) => {
    res.send('I am root');
});

app.get('/api', tokenCheck, (req, res) => {
    res.send('Data');
});

app.get('/random', (req, res) => {
    res.send('i am random');
});

app.get('/err', (req, res) => {
    abcd=abcd;
});

app.use((err, req, res, next) => {
    console.log('-------error-------');
    res.send(err);
});

// app.use((req, res, next) => {
//     res.status(404).send('Page not found!');
// });

app.listen(8080, () => {
    console.log('app is listening on port 8080');
});