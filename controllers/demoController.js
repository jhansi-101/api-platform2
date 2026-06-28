const weather = (req, res) => {

    res.json({

        city: "Hyderabad",

        temperature: 35,

        condition: "Sunny"

    });

};

const books = (req, res) => {

    res.json([

        {

            id: 1,

            name: "Node.js Design Patterns"

        },

        {

            id: 2,

            name: "Express.js Guide"

        }

    ]);

};

const movies = (req, res) => {

    res.json([

        {

            id: 1,

            title: "Inception"

        },

        {

            id: 2,

            title: "Interstellar"

        }

    ]);

};

module.exports = {

    weather,

    books,

    movies

};