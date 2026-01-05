
const fs = require('fs');

fs.readFile('head.txt','utf8',(err, head)=>{
  if(err) return console.log(err);
  fs.readFile('body.txt','utf8',(err, body)=>{
    if(err) return console.log(err);
    fs.readFile('leg.txt','utf8',(err, leg)=>{
      if(err) return console.log(err);
      fs.readFile('feet.txt','utf8',(err, feet)=>{
        if(err) return console.log(err);
        const result = head + "\n" + body + "\n" + leg + "\n" + feet;
        fs.writeFile('robot.txt', result, 'utf8', (err)=>{
          if(err) console.log(err);
          else console.log("robot.txt created");
        });
      });
    });
  });
});
