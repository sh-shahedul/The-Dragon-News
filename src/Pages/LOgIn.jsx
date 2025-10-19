import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';
// import { AuthContext } from '../Provider/AuthProvider';

const LOgIn = () => {
  const {signinUser}=use(AuthContext)
  const location =useLocation()
  console.log(location)
  const navigate = useNavigate()

     const handelLogIn=(e)=>{
         e.preventDefault()
        
        const form = e.target
        const email = form.email.value
        const password = form.password.value
         console.log('clicked',email,password)
         signinUser(email,password)
          .then(result=>{
            console.log(result.user)
            navigate(location.state || '/')

         })
         .catch( error=>{
            console.log(error.message)
         })
     }


    return (
        <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">

            <form onSubmit={handelLogIn}>
                <fieldset className="fieldset">
          <h2 className='text-2xl font-semibold text-center py-6'>Login your account</h2>
          {/* email  */}
          <label className="label">Email address</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          {/* password  */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
              <p className='font-semibold text-center py-3'>Dont’t Have An Account ? <Link to='/auth/register' className='text-secondary underline'>Register</Link></p>
                 </fieldset>
            </form>
      </div>
    </div>
        </div>
    );
};

export default LOgIn;