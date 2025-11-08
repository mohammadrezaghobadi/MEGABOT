
import React, { useEffect, useState } from 'react'

const Login = () => {
  const [user,setUser] = useState();

  useEffect(() => {
    const str = localStorage.getItem("userDetail");
    const parsedObj = JSON.parse(str);

    if(parsedObj?.name) {
      setUser(parsedObj);
    }
  },[])

  return (
    <div 
      className='tab-pane fade show active'
      id='login-tab-pane'
      role='tabpanel'
      aria-labelledby='login-tab'
      tabindex="0">
        <div className="auth-form">
          {
            user ? "" : (
              <>
                <div className="mb-3 form-group">
                  <i className="iconsax" data-icon="mail"></i>
                  <label htmlFor="emailid" className='form-label'>
                    Email Id
                  </label>
                  <input type='email' className='form-control' placeholder='email id' id='emilid' />
                </div>
                <div className="mb-3 form-group">
                  <i className="iconsax" data-icon="lock-2"></i>
                  <label htmlFor="password" className='form-label'>
                    Password
                  </label>
                  <input type='password' className='form-control' placeholder='email id' id='password' />
                </div>
              </>
            )
          }
          <a href={user ? "/chat" : ""} className="btn-solid w-100 text-center mt-3"
          data-cursor="pointer">
            {user ? "Star Chatting" : "Login me in"}
          </a>
          {
            user ? "" : (
              <h4 className="text-title text-center mt-3">
                Don't have an account? <a data-cursor="pointer" href='#'>SignUp</a>
              </h4>
            )
          }
        </div>
    </div>
  )
}

export default Login