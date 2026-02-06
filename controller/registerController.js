const registerUser = (req,res) =>{

    res.send("Registration completed succesfully")
}

const showUser = (req,res) => {

    res.send('Hello')
}

module.exports = {registerUser,showUser}

