const supabase = require("../config/supabase");

const getLogs = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const endpoint = req.query.endpoint;
        const status = req.query.status;

        const from = (page - 1) * limit;
        const to = from + limit - 1;

        let query = supabase
            .from("request_logs")
            .select("*", { count: "exact" })
            .eq("user_id", req.user.id);

        if (endpoint) {

            query = query.ilike("endpoint", `%${endpoint}%`);

        }

        if (status) {

            query = query.eq("status_code", status);

        }

        // First get the total count
const { count } = await supabase
    .from("request_logs")
    .select("*", { count: "exact", head: true })
    .eq("user_id", req.user.id);

const totalPages = Math.ceil(count / limit);

if (page > totalPages && count > 0) {
    return res.json({
        page,
        limit,
        totalLogs: count,
        totalPages,
        logs: []
    });
}

// Now fetch the requested page
const { data, error } = await query
    .order("created_at", { ascending: false })
    .range(from, to);

        if (error) {

            return res.status(500).json(error);

        }

        res.json({

            page,

            limit,

            totalLogs: count,

            totalPages: Math.ceil(count / limit),

            logs: data

        });

    } catch (err) {

        res.status(500).json({

            error: err.message

        });

    }

};

module.exports = {

    getLogs

};