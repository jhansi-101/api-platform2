const supabase = require("../config/supabase");

const plans = require("../utils/plans");

const rateLimitMiddleware = async (req, res, next) => {

    try {

        const apiKey = req.apiKey;

        const limit = plans[apiKey.plan] || 100;

        const now = new Date();

        let { data } = await supabase
            .from("rate_limits")
            .select("*")
            .eq("api_key_id", apiKey.id)
            .single();

        if (!data) {

            const tomorrow = new Date();

            tomorrow.setDate(tomorrow.getDate() + 1);

            const { data: inserted, error: insertError } = await supabase
                .from("rate_limits")
                .insert([
                    {
                        api_key_id: apiKey.id,
                        request_count: 1,
                        reset_time: tomorrow
                    }
                ])
                .select();

            if (insertError) {
                return res.status(500).json(insertError);
            }

            req.rateLimit = inserted[0];

            return next();
        }

        if (new Date(data.reset_time) < now) {

            const tomorrow = new Date();

            tomorrow.setDate(tomorrow.getDate() + 1);

            await supabase
                .from("rate_limits")
                .update({
                    request_count: 1,
                    reset_time: tomorrow
                })
                .eq("api_key_id", apiKey.id);

            return next();
        }

        if (data.request_count >= limit) {

            return res.status(429).json({

                message: "Rate Limit Exceeded"

            });

        }

        await supabase
            .from("rate_limits")
            .update({

                request_count: data.request_count + 1

            })
            .eq("api_key_id", apiKey.id);

        next();

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

module.exports = rateLimitMiddleware;