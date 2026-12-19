
import { useState } from 'react';
import RegisterCom from '../auth/register/RegisterCom';
import Login from '../auth/login/Login';



export default function () {
  const[auth,setAuth] =useState('login');

  return (
    <>
      <div className="container min-h-screen bg-[#f0f2f5] px-4 py-8 sm:py-12 lg:flex lg:items-center">
        <div className='mx-auto flex w-full max-w-6xl flex-col items-center gap-6 sm:gap-8 lg:flex-row lg:items-center lg:justify-between'>
          <div className="order-2 w-full max-w-xl text-center lg:order-1 lg:text-left">
            <h1 className='hidden text-5xl font-extrabold tracking-tight text-[#00298d] sm:text-6xl lg:block'>Route Posts</h1>
            <p className='hidden mt-4 text-2xl font-medium leading-snug text-slate-800 lg:block'>Connect with friends and the world around you on Route Posts.</p>
            <div className='mt-6 rounded-2xl border border-[#c9d5ff] bg-white/80 p-4 shadow-sm backdrop-blur sm:p-5'>
              <p className='text-sm font-extrabold uppercase tracking-[0.14em] text-[#00298d]'>About Route Academy</p>
              <p className='mt-1 text-lg font-bold text-slate-900'>Egypt's Leading IT Training Center Since 2012</p>
              <p className='mt-2 text-sm leading-relaxed text-slate-700'>Route Academy is the premier IT training center in Egypt, established in 2012. We specialize in delivering high-quality training courses in programming, web development, and application development. We've identified the unique challenges people may face when learning new technology and made efforts to provide strategies to overcome them.</p>
              <div className='mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3'>
                <div className='rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2'>
                  <p className='text-base font-extrabold text-[#00298d]'>2012 </p>
                  <p className='text-[11px] font-bold uppercase tracking-wide text-slate-600'>Founded </p>
                </div>
                 <div className='rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2'>
                  <p className='text-base font-extrabold text-[#00298d]'> 40K+</p>
                  <p className='text-[11px] font-bold uppercase tracking-wide text-slate-600'> Graduates</p>
                </div>
                 <div className='rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2'>
                  <p className='text-base font-extrabold text-[#00298d]'>50+ </p>
                  <p className='text-[11px] font-bold uppercase tracking-wide text-slate-600'>Partner Companies </p>
                </div>
                 <div className='rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2'>
                  <p className='text-base font-extrabold text-[#00298d]'>5 </p>
                  <p className='text-[11px] font-bold uppercase tracking-wide text-slate-600'>Branches </p>
                </div>
                 <div className='rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2'>
                  <p className='text-base font-extrabold text-[#00298d]'>20 </p>
                  <p className='text-[11px] font-bold uppercase tracking-wide text-slate-600'>Diplomas Available </p>
                </div>
              </div>


            </div>

          </div>
          <div className="order-1 w-full max-w-107.5 rounded-2xl px-3 pb-3 bg-white lg:order-2">
            <div className='rounded-2xl mb-2 sm:p-6'>
              <div className='flex text-center items-center  rounded-xl bg-slate-100 p-1 font-bold '>
                <div className='cursor-pointer w-1/2'>
                   <span  className='rounded-lg p-3 block text-sm font-extrabold transition text-slate-600'
                    onClick= {() =>setAuth('login')} 
                      style ={auth=='login'?{backgroundColor:'white'}:{} }>
                      Login</span>

                </div>
                <div className='cursor-pointer w-1/2'>
                   <span  className='rounded-lg p-3  block text-sm font-extrabold transition text-slate-600'
                    onClick= {() =>setAuth('register')} 
                      style ={auth=='register'?{backgroundColor:'white'}:{} }>
                      register</span>


                </div>

            </div>


    


          </div>
                  
        
        
          {auth == 'login'?<Login></Login>:  <RegisterCom></RegisterCom>}
        </div>
      </div>
      </div>
    </>
  )
}
