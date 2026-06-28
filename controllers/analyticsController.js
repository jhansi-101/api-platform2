const supabase = require("../config/supabase");

// Total Requests
const totalRequests = async (req, res) => {
    try {

        const { count, error } = await supabase
            .from("request_logs")
            .select("*", { count: "exact", head: true })
            .eq("user_id", req.user.id);

        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            totalRequests: count
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
};

// Total Errors
const totalErrors = async (req, res) => {

    try {

        const { count, error } = await supabase
            .from("request_logs")
            .select("*", { count: "exact", head: true })
            .eq("user_id", req.user.id)
            .gte("status_code", 400);

        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            errors: count
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

// Today's Requests
const todayRequests = async (req, res) => {

    try {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const { count, error } = await supabase
            .from("request_logs")
            .select("*", { count: "exact", head: true })
            .eq("user_id", req.user.id)
            .gte("created_at", today.toISOString());

        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            today: count
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

// Average Response Time
const averageResponse = async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("request_logs")
            .select("response_time")
            .eq("user_id", req.user.id);

        if (error) {
            return res.status(500).json(error);
        }

        if (data.length === 0) {

            return res.json({
                averageResponseTime: "0 ms"
            });

        }

        const total = data.reduce(
            (sum, item) => sum + item.response_time,
            0
        );

        const average = total / data.length;

        res.json({
            averageResponseTime: `${average.toFixed(2)} ms`
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

// Top Endpoints
const topEndpoints = async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("request_logs")
            .select("endpoint")
            .eq("user_id", req.user.id);

        if (error) {
            return res.status(500).json(error);
        }

        const map = {};

        data.forEach(item => {
            map[item.endpoint] = (map[item.endpoint] || 0) + 1;
        });

        const result = Object.entries(map)
            .map(([endpoint, count]) => ({
                endpoint,
                count
            }))
            .sort((a, b) => b.count - a.count);

        res.json(result);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

module.exports = {
    totalRequests,
    totalErrors,
    todayRequests,
    averageResponse,
    topEndpoints
};