import ApiError from "../utils/ApiError.js"

const notFoundMiddleware = (req, res, next) => {
    next(new ApiError(404 ,"Route not found"))
}

export default notFoundMiddleware;