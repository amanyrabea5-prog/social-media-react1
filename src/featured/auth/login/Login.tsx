
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";

import { TbBrandMailgun } from "react-icons/tb";


import { IoKeyOutline } from "react-icons/io5";
import { zodResolver } from "@hookform/resolvers/zod";


import { useContext, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import { loginScheme, type loginDataType } from "./loignschema";
import { signIn } from "../apis/loginapi";
import { useNavigate } from "react-router-dom";
import { authContext } from "../../../context/AuthContext";




export default function Login() {
  const context = useContext(authContext);
  if(!context)
    throw new Error('')

  const {isLogin,setLogin,user,setUser}= context



  const [isLoading ,setLoading]=useState(false);
  const navigate =useNavigate()


  const { register, handleSubmit, formState: { errors } } = useForm<loginDataType>({
    resolver: zodResolver(loginScheme),
    defaultValues: {
    
      email: '',
     
      password: '',
     

    }
  })
  // type registerData={
  //   name:string,
  // username:string,
  // email:string,
  // dateOfBirth:string,
  // gender:'female|male',
  // password:string,
  // rePassword:string
  // }
  async function onSubmit(data:loginDataType ) {
    setLoading(true)
    console.log(isLogin);

    try {
     const payLoad= await signIn(data);
     if(payLoad.success){
      localStorage.setItem('userToken',payLoad.data.token);
      localStorage.setItem('userData',JSON.stringify(payLoad.data.user))
      setUser(payLoad.data.user)
      

      setLogin(payLoad.data.token)
  toast.success('login successful');
  navigate('/feed')
  
  
  
  
     }
     
    
     
    } catch (error:any) {
      toast.error(error.response?.data.message)


       console.log('Status:', error.response?.status);
    console.log( error.response?.data.message);
      
    }
    finally{
      setLoading(false)
    }

  }

  return (
    <>
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Log in to Route Posts</h2>
        <p className="mt-1 text-sm text-slate-500"> Log in and continue your social journey.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="flex max-w-md flex-col gap-2">
          {/* email */}
        
          <div>
            <div className="mb-2 block">
              <Label color="black" htmlFor="email">email:</Label>
            </div>
            <TextInput icon={TbBrandMailgun} {...register('email')} theme={{
              field: {
                input: {
                  colors: {
                    gray: '!bg-slate-50 !text-slate-900'
                  }
                }
              }
            }} id="email" type="email" shadow />
            {errors.email && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
              <span className="font-medium">{errors.email?.message}</span>
            </div>}

          </div>



         


       
{/* password */}

          <div>
            <div className="mb-2 block">
              <Label color="black" htmlFor="password">password:</Label>
            </div>
            <TextInput icon={IoKeyOutline} {...register('password')} theme={{
              field: {
                input: {
                  colors: {
                    gray: '!bg-slate-50 !text-slate-900'
                  }
                }
              }
            }} id="password" type="password" shadow />
            {errors.password && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
              <span className="font-medium">{errors.password?.message}</span>
            </div>}

          </div>

         

          <Button className="!Py-3 !mt-2 !bg-[#00298d] hover:!bg-[#001f6b] !text-white " type="submit">
            
            {isLoading ? <FaSpinner></FaSpinner>:'login'}
            </Button>
        </form>

      </div>



    </>

  )
}
