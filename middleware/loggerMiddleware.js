const supabase = require("../config/supabase");

const loggerMiddleware = (req, res, next) => {

    const start = Date.now();

    res.on("finish", async () => {

        const responseTime = Date.now() - start;

        await supabase
            .from("request_logs")
            .insert([
                {
                    user_id: req.apiKey.user_id,
                    api_key_id: req.apiKey.id,
                    endpoint: req.originalUrl,
                    method: req.method,
                    status_code: res.statusCode,
                    response_time: responseTime,
                    ip_address: req.ip
                }
            ]);

    });

    next();

};

module.exports = loggerMiddleware;