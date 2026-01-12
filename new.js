const express = require('express');
const path = require('path');
const app = express();

// middleware =>It allows the server to read JSON data sent from the client.

app.use(express.json());   //express.json() it convert JSON data into a javaScript object
 let users=[
    {id: 1, name: 'nikhil', age:23, email: 'nik343@express.com'},
    {id: 2, name: 'rahul', age:23, email: 'rahul343@express.com'},
 ];

 // Get all user  => Retrieve all users (Get the list of all users from the server)
 
 app.get('/api/users', (req, res)  =>{
    res.json(users);  // send data in Json format
 
 });


  //# GET 

  app.get('/api/users/:id',(req, res) => {
    const user =users.find(u => u.id === parseInt(req.params.id))
    if (!user) return res.status(404).json ({message : 'user not found '});
    res.json(user);
  });



  //# POST => create a new user 

app.post('/api/users', (req,res) =>{
    const newUser ={
        id: users.length + 1,
        name:req.body.name,
        age:req.body.age,
        email:req.body.email
    };
    users .push(newUser);
    res.status(201).json(newUser);

});



//# PUT =>  update  a user completly

app.put('/api/users/:id', (req, res) => {
 const user =users.find(u=> u.id === parseInt(req.params.id) );
 if(!user) return res.status(404).json({message : 'user not found '});
user.name =req.body.name;
user.age= req.body.age;
user.email=req.body.email;

res.json(user);

});


//# DELETE =>  remove a user

app.delete('/api/users/:id',(req, res) => {
    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
    if (userIndex === -1)return res.status(404).json({message : 'user not found'});

    const deletedUser = users.splice(userIndex,1);
    res.json(deletedUser[0]);


});


app.listen( 6000,() =>{
    console.log('Server running on the port 6000');

});




// all about rest API

