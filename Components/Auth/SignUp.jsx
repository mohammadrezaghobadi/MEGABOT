import React, { useState } from 'react'

const SignUp = () => {

  const [user,setUser] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: ""
  })

  const handelFormFieldChange= (fieldName,e) => {
    setUser({...user,[fieldName]:e.target.value})
  }

  const createAccount = (e) => {
    e.preventDefault();
    if(user.name || user.email || user.password || user.passwordConfirm) {
      const jsonObj = JSON.stringify(user);
      localStorage.setItem("userDetail", jsonObj);
      window.location.reload();
    }
  }

  return (
    <div 
      className='tab-pane fade'
      id='signup-tab-pane'
      role='tabpanel'
      aria-labelledby='signup-tab'
      tabindex="0">
        <div className="auth-form">
            <div className="mb-3 form-group">
              <i className="iconsax" data-icon="mail"></i>
              <label htmlFor="name" className='form-label'>
                Name
              </label>
              <input type='text' onChange={(e) => handelFormFieldChange("name",e)} className='form-control' placeholder='name' id='name' />
            </div>
            <div className="mb-3 form-group">
              <i className="iconsax" data-icon="mail"></i>
              <label htmlFor="emailid" className='form-label'>
                Email Id
              </label>
              <input type='email' onChange={(e) => handelFormFieldChange("email",e)} className='form-control' placeholder='email id' id='emilid' />
            </div>
            <div className="mb-3 form-group">
              <i className="iconsax" data-icon="lock-2"></i>
              <label htmlFor="password" className='form-label'>
                Password
              </label>
              <input type='password' onChange={(e) => handelFormFieldChange("password",e)} className='form-control' placeholder='password' id='password' />
            </div>
            <div className="mb-3 form-group">
              <i className="iconsax" data-icon="lock-2"></i>
              <label htmlFor="confirmPassword" className='form-label'>
                Confirm Password
              </label>
              <input type='password' onChange={(e) => handelFormFieldChange("passwordConfirm",e)} className='form-control' placeholder='confirm password' id='confirmPassword' />
            </div>

          <a href="#" className="btn-solid w-100 text-center mt-3"
          data-cursor="pointer" onClick={(e) => createAccount(e)}>
            SignUp
          </a>
          <h4 className='text-title text-center mt-3'>
            Already have an account? <a href='#' data-cursor="pointer">Sign in</a>
          </h4>
        </div>
    </div>
  )
}

export default SignUp