const supabase = require("../config/supabase");

// Register
const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;
        console.log("Email:", JSON.stringify(email));
        console.log("Password:", JSON.stringify(password));
        const { data, error } = await supabase.auth.signUp({

            email,
            password,

            options: {
                data: {
                    name
                }
            }

        });

        if (error) {
            return res.status(400).json(error);
        }

        res.status(201).json({
            message: "Registration Successful",
            user: data.user
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

// Login
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const { data, error } =
            await supabase.auth.signInWithPassword({

                email,
                password

            });

        if (error) {
            return res.status(401).json(error);
        }

        res.json({

            message: "Login Successful",

            access_token: data.session.access_token,

            refresh_token: data.session.refresh_token,

            user: data.user

        });

    } catch (err) {

        res.status(500).json({

            error: err.message

        });

    }

};

// Logout
const logout = async (req, res) => {

    try {

        const { error } = await supabase.auth.signOut();

        if (error) {
            return res.status(400).json(error);
        }

        res.json({
            message: "Logged Out Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

const profile = async (req, res) => {

    res.json({

        id: req.user.id,

        email: req.user.email,

        metadata: req.user.user_metadata

    });

};

module.exports = {
    register,
    login,
    logout,
    profile
};