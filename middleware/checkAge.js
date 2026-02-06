const checkAge = (req, res, next) => {

    const age = Number(req.body.age)

    if (!age) {

        res.status(400).send("Age required")
    }

    if (age < 18) {

        return res.status(404).send("not allowed")
    }

    next()
}

module.exports = checkAge
