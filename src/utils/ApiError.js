class ApiError extends Error{
    constructor(statusCode,  message, errors= []){
        super(message)

        this.statusCode = statusCode
        this.message = message
        this.success = false
        this.error = errors

        Error.captureStackTrace(this,this.constructor)
    }
}

export default ApiError