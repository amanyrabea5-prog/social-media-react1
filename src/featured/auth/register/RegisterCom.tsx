
import { Button, Label, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { GoPerson } from "react-icons/go";
import { TbBrandMailgun } from "react-icons/tb";
import { IoPeople } from "react-icons/io5";
import { CiCalendarDate } from "react-icons/ci";
import { IoKeyOutline } from "react-icons/io5";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type rgisterDataType } from "./register schema/registerScham";
import { signUP } from "../apis/registerapi";
import { useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";




export default function RegisterCom() {
  const [isLoading ,setLoading]=useState(false)
  

  const { register, handleSubmit, formState: { errors } } = useForm<rgisterDataType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      dateOfBirth: '',
      gender: 'female',
      password: '',
      rePassword: ''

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
  async function onSubmit(data: rgisterDataType) {
    setLoading(true)

    try {
     const payLoad= await signUP(data);
     console.log(payLoad);
     if(payLoad.success)
      toast.success('account created')
     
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
        <h2 className="text-2xl font-extrabold text-slate-900">Create a new account</h2>
        <p className="mt-1 text-sm text-slate-500"> It is quick and easy.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="flex max-w-md flex-col gap-2">
          {/* name */}
          <div>
            <div className="mb-2 block">
              <Label color="black" htmlFor="name">name:</Label>
            </div>
            <TextInput icon={GoPerson} theme={{
              field: {
                input: {
                  colors: {
                    gray: 'bg-slate-50! text-slate-900!'
                  }
                }
              }
            }} id="name" {...register('name')} type="text" shadow />
            {errors.name && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
              <span className="font-medium">{errors.name?.message}</span>
            </div>}


          </div>

          <div>
            <div className="mb-2 block">
              <Label color="black" htmlFor="name">user name:</Label>
            </div>
            <TextInput icon={TbBrandMailgun}  {...register('username')} theme={{
              field: {
                input: {
                  colors: {
                    gray: '!bg-slate-50 !text-slate-900'
                  }
                }
              }
            }} id="name" type="text" shadow />
            {errors.username && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
              <span className="font-medium">{errors.username?.message}</span>
            </div>}

          </div>
       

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



          <div >
            <div className="mb-2 block">
              <Label color="black" htmlFor="Gender">Gender:</Label>
            </div>
            <Select icon={IoPeople} {...register('gender')} theme={{ field: { select: { colors: { gray: '!bg-slate-50 !text-slate-900' } } } }} id="gender">
              <option className="text-black">female</option>
              <option className="text-black">male</option>

            </Select>
          </div>


          <div>
            <div className="mb-2 block">
              <Label color="black" htmlFor="dateOfBirth">dateOfBirth:</Label>
            </div>
            <TextInput icon={CiCalendarDate} {...register('dateOfBirth')} theme={{
              field: {
                input: {
                  colors: {
                    gray: '!bg-slate-50 !text-slate-900'
                  }
                }
              }
            }} id="dateOfBirth" type="date" shadow />
            {errors.dateOfBirth && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
              <span className="font-medium">{errors.dateOfBirth?.message}</span>
            </div>}

          </div>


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

          <div>
            <div className="mb-2 block">
              <Label color="black" htmlFor="rePassword">confirm Password:</Label>
            </div>
            <TextInput icon={IoKeyOutline} {...register('rePassword')} theme={{
              field: {
                input: {
                  colors: {
                    gray: '!bg-slate-50 !text-slate-900'
                  }
                }
              }
            }} id="rePassword" type="password" shadow />
            {errors.rePassword && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
              <span className="font-medium">{errors.rePassword?.message}</span>
            </div>}

          </div>


          <Button className="!Py-3 !mt-2 !bg-[#00298d] hover:!bg-[#001f6b] !text-white " type="submit">
            
            {isLoading ? <FaSpinner></FaSpinner>:'Create New Account'}
            </Button>
        </form>

      </div>



    </>

  )
}
