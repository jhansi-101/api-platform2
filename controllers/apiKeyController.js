const supabase = require("../config/supabase");
const generateApiKey = require("../utils/generateApiKey");

// Create API Key
const createApiKey = async (req, res) => {
    try {

        const userId = req.user.id;
        const { plan } = req.body;

        const apiKey = generateApiKey();

        const { data, error } = await supabase
            .from("api_keys")
            .insert([
                {
                    user_id: userId,
                    api_key: apiKey,
                    plan: plan || "free"
                }
            ])
            .select();

        if (error) {
            return res.status(500).json(error);
        }

        res.status(201).json({
            message: "API Key Created",
            apiKey: data[0]
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
};

// Get All API Keys
const getApiKeys = async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("api_keys")
            .select("*")
            .eq("user_id", req.user.id)
            .order("created_at", { ascending: false });

        if (error) {
            return res.status(500).json(error);
        }

        res.json(data);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

// Update API Key (Activate/Deactivate or Change Plan)
const updateApiKey = async (req, res) => {

    try {

        const { id } = req.params;
        const { active, plan } = req.body;

        const updateData = {};

        if (typeof active === "boolean") {
            updateData.active = active;
        }

        if (plan) {
            updateData.plan = plan;
        }

        const { data, error } = await supabase
            .from("api_keys")
            .update(updateData)
            .eq("id", id)
            .eq("user_id", req.user.id)
            .select();

        if (error) {
            return res.status(500).json(error);
        }

        if (!data.length) {
            return res.status(404).json({
                message: "API Key not found"
            });
        }

        res.json({
            message: "API Key Updated",
            apiKey: data[0]
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

// Delete API Key
const deleteApiKey = async (req, res) => {

    try {

        const { id } = req.params;

        const { error } = await supabase
            .from("api_keys")
            .delete()
            .eq("id", id)
            .eq("user_id", req.user.id);

        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            message: "API Key Deleted"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

};

module.exports = {
    createApiKey,
    getApiKeys,
    updateApiKey,
    deleteApiKey
};