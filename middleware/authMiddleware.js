const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    try {

        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({ message: "No token, authorization denied" });
        }

        // remove Bearer from string
        const actualToken = token.startsWith("Bearer ")
            ? token.slice(7, token.length)
            : token;

        const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {

        res.status(401).json({ message: "Token is not valid" });

    }

};

module.exports = authMiddleware;
