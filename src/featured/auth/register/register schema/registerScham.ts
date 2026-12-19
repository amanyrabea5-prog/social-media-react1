
  
  import * as Z from 'zod'
  
  export const registerSchema =Z.object({
    name: Z.string().nonempty('this field is required!').min(3,'min 3 char').max(15),
    username:Z.string(),
    email :Z.string().nonempty('this field is required!').email(),
    password: Z.string().nonempty('this field is required!').regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain 8+ characters, uppercase, lowercase, a number, and a special character.'),
     rePassword: Z.string().nonempty('this field is required!'),
    dateOfBirth: Z.string()
    .nonempty('This field is required!')
    .refine((date) => {
      const birthDate = new Date(date);
      const today = new Date();

      let age = today.getFullYear() - birthDate.getFullYear();

      const hasBirthdayPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
          today.getDate() >= birthDate.getDate());

      if (!hasBirthdayPassed) age--;

      return age >= 10;
    }, { error: 'You must be at least 10 years old.' }),
     gender : Z.enum(['female','male'])
  
  }).refine((data)=> data.password == data.rePassword , {error:'password &rePassword do not match' , path:['rePassword']}) 
  
  export type rgisterDataType = Z.infer< typeof registerSchema>