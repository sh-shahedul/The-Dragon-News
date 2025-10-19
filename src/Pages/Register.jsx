import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';
// import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
    const navigate = useNavigate()
    const {createUser,updateProfileuser,setuser}=use(AuthContext)
     const handelRegister =(e)=>{
        e.preventDefault()
        
        const form = e.target
        const name = form.name.value
        const photo = form.photo.value
        const email = form.email.value
        const password = form.password.value
         console.log('clicked',name,photo,email,password)
         createUser(email,password)
         .then(result=>{
            console.log(result.user)

            updateProfileuser({ displayName: name,  photoURL: photo  })
            .then(()=>{
                 setuser({...result.user, displayName: name,  photoURL: photo  })
            })
            .catch((error)=>{
                console.log(error)
                setuser(result.user)
            })
           navigate('/')
         })
         .catch( error=>{
            console.log(error.message)

         })
     }

    return (
        <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">

            <form onSubmit={handelRegister}>
                <fieldset className="fieldset">
                    <h2 className='text-2xl font-semibold text-center py-6'>Register your account</h2>
                    <hr className='text-gray-200 pb-4' />
               {/* name  */}
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="Your Name" />
            {/* photo  URL  */}
          <label className="label">Photo URL</label>
          <input type="text" name='photo' className="input" placeholder="Photo URL" />
               {/* email  */}
          <label className="label">Email address</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          {/* password  */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
         
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
              <p className='font-semibold text-center py-3'>All ready Have An Account ? <Link to='/auth/login' className='text-secondary underline'>Login</Link></p>
                 </fieldset>
            </form>
      </div>
    </div>
        </div>
    );
};

export default Register;