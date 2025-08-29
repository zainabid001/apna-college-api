const jwt = require('jsonwebtoken');

const authenticate = (request, response, next) => {
    // Get the Authorization header
    const authHeader = request.header('Authorization');

    // Check if header exists and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return response.status(401).json({ msg: 'No token, authentication denied' });
    }

    // Extract the token from the header
    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        request.user = decoded.user;
        next();
    } catch (error) {
        return response.status(401).json({ msg: 'Invalid token' });
    }
};

module.exports = authenticate;
