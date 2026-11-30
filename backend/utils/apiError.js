class apiError extends Error{
    constructor(
        statusCode,
        message = 'Error occured',
        errors = [],
        stack = ''
    ){
          super(message)
          this.statusCode = statusCode
          this.success = false
          this.data = null 
          this.errors = errors

          if(stack){
            this.stack = stack
          }
          else{
            Error.captureStackTrace(this,this.constructor)
          }
    }
}
export {apiError}
