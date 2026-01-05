
const express = require('express');
const fs = require('fs');
const app = express();

app.get('/read-users', (req,res)=>{
  fs.readFile('users.json','utf8',(err,data)=>{
    if(err) return res.send(err);
    res.json(JSON.parse(data));
  });
});

app.listen(3000, ()=>console.log('Server started'));
