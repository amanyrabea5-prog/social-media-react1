
  
  import * as Z from 'zod'
  
  export const loginScheme =Z.object({
 
    email :Z.string().nonempty('this field is required!').email(),
    password: Z.string().nonempty('this field is required!'),
     
  
  })
  
  export type loginDataType = Z.infer< typeof loginScheme>