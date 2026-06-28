const { nanoid } = require("nanoid");

function generateApiKey() {

    return "sk_" + nanoid(32);

}

module.exports = generateApiKey;