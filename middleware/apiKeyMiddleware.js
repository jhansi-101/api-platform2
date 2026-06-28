const supabase = require("../config/supabase");

const apiKeyMiddleware = async (req, res, next) => {

    try {

        const apiKey = req.headers["x-api-key"];

        if (!apiKey) {

            return res.status(401).json({
                message: "API Key Missing"
            });

        }

        const { data, error } = await supabase
            .from("api_keys")
            .select("*")
            .eq("api_key", apiKey)
            .single();

        if (error || !data) {

            return res.status(401).json({
                message: "Invalid API Key"
            });

        }

        if (!data.active) {

            return res.status(403).json({
                message: "API Key Disabled"
            });

        }

        req.apiKey = data;

        next();

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

module.exports = apiKeyMiddleware;