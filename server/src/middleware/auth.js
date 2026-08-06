export const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated) {
        return next();
    } 

    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Not logged in",
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        return next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
};