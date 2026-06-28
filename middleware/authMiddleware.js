const supabase = require("../config/supabase");

const authMiddleware = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {

            return res.status(401).json({
                message: "No Token"
            });

        }

        const token = authHeader.split(" ")[1];
        console.log("Token received:", token);

        const { data, error } =
            await supabase.auth.getUser(token);

        if (error) {
    console.log(error);

    return res.status(401).json({
        message: "Invalid Token",
        error: error.message
    });
}

        req.user = data.user;

        next();

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

module.exports = authMiddleware;