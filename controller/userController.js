const User = require('../model/userModel');

exports.addUser = (req,res)=>{
    const name = req.body.name;
    const age = req.body.age;
    const email = req.body.email;

    const user = new User({
        name:name,
        age:age,
        email:email
    })
    user.save()
    .then(use =>{
        res.status(201).json({message:'user added succsessfully',
            user:use
        })
    }).catch(err=>{
        res.status(500).json({message:"unable to add the user"})
    })
}
exports.getUser = (req,res)=>{
    User.find()
    .then(user=>{
       res.status(200).json(user)
    })
    .catch (err=>{
        res.status(500).json('failsed to fetch the user')
    })
}
exports.getUserById = (req,res)=>{
    const id = req.params.id
    User.findById(id)
    .then(user=>{
       res.status(200).json(user)
    })
    .catch (err=>{
        res.status(500).json('failsed to fetch the user')
    })
}

exports.updateUser = (req,res)=>{
    let id = req.params.id;
    let {name,age,email} = req.body;
    User.findByIdAndUpdate(id,{name,age,email})
    .then(user=>{
        if(!user){
            return res.status(404).json({message:'user not found'})
        }
       res.status(200).json({message:"user updated"})
    })
    .catch (err=>{
        res.status(500).json('failsed to update the user')
    })

}
exports.deleteUser = (req,res)=>{
    let id = req.params.id;
    User.findByIdAndDelete(id)
    .then(user=>{
        if(!user){
           return  res.status(404).json({message:'user not found'})
        }
       res.status(200).json({message:"User deleted succsessfully"})
    })
    .catch (err=>{
        res.status(500).json('failsed to delete the user')
    })

}