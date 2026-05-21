import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
    try {
        console.log("cookies =>", req.cookies);
        console.log("headers token =>", req.headers.token);

        let token = req.cookies.token || req.headers.token;

        if (!token) {
            return res.status(400).json({
                message: "user doesn't have token"
            });
        }

        let verifyToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!verifyToken) {
            return res.status(400).json({
                message: "user doesn't have valid token"
            });
        }

        req.userId = verifyToken.userId;
        next();

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: `is auth error ${error}`
        });
    }
};

export default isAuth;