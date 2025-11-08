import React, { useEffect, useState } from 'react';
import { MdPaid } from "react-icons/md";
import { BiMenu } from 'react-icons/bi';

import { useStateContext } from "../../Context/index";

const Sitting = () => {
  const [user,setUser] = useState();
  const { userMembership } = useStateContext();

  useEffect(() => {
    const str = localStorage.getItem("userDetail");
    const parseObj = JSON.parse(str);

    if (parseObj?.name) {
      setUser(parseObj);
    }
  },[])

  const [userNew,setUserNew] = useState({
    name: user?.name || "",
    surname: "",
    email: user?.email || "",
    password: user?.password || "",
    passwordConfirm: user?.passwordConfirm || "",
  });

  const handleFormFieldChange = (fieldName, e) => {
    setUserNew({...userNew,[fieldName]: e.target.value});
  }

  const updateUser = () => {
    const jsonObj = JSON.stringify(userNew);
    localStorage.setItem("userDetail", jsonObj);
    window.location.reload();
  }

  return (
    <div 
    className='tab-pane fade'
    id='settings'
    role='tabpanel'
    aria-labelledby='settings'
    tabIndex="0">
      <div className='main-wrapper p-0'>
        <div className='fixed-header'>
          <div className='d-flex align-items-center gap-2'>
          <button className='navbar-toggler d-md-none d-block' type='button'
            data-bs-toggle="collapse" data-bs-target="#mainnavbarNav" 
            aria-controls='mainnavbarNav' aria-expanded="false"
            aria-label='Toggle navigation'>
            <BiMenu className='mobile_custom_menu' />
          </button>
          <a href='/' className='logo-icon d-flex d-md-none'>
            <img src='assets/svg/logo-icon.svg' className='img-fluid' alt='' />
          </a>
          <h3>Settings</h3>
          </div>
          <a className='premium-btn' href='/' data-cursor="pointer">
            <i className='iconsax' data-icon="crown-2"></i>
            <MdPaid /> Get <span>premium</span>
          </a>
        </div>
        <div className='main-section d-flex gap-4 flex-column'>
          <div className='container card p-0'>
            <div className='card-header'>
              <h3 className='text-white'>My account</h3>
            </div>
            <div className="card-body px-sm-4 px-3">
              <div className="my-account">
                <div className="user-detail"></div>
                <div className="user-main">
                  <div className="user-profile">
                    <img src="theblockchaincoders.jpg" alt="" className="img-fluid" />
                    <i className="iconsax" data-icon='camera'></i>
                  </div>
                  <div className="user-option">
                    <h4>{user?.name}</h4>
                    <p>{user?.email}</p>
                  </div>
                </div>
                <form className="msger-inputarea md-0">
                  <div className="row">
                    <div className="col-sm-6 col-12">
                      <div className="mb-3">
                        <label for="firstname" className="form-label">
                          First Name
                        </label>
                        <input 
                          type="text" 
                          className="msger-input"
                          id='firstname'
                          placeholder={user?.name}
                          onChange={(e) => handleFormFieldChange("name",e)}
                           />
                      </div>
                    </div>
                    <div className="col-sm-6 col-12">
                      <div className="mb-3">
                        <label for="lastname" className="form-label">
                          Last Name
                        </label>
                        <input 
                          type="text" 
                          className="msger-input"
                          id='lastname'
                          placeholder={user?.surname}
                          onChange={(e) => handleFormFieldChange("surname",e)}
                           />
                      </div>
                    </div>
                    <div className="col-sm-6 col-12">
                      <div className="mb-3">
                        <label for="emailid" className="form-label">
                          Email address
                        </label>
                        <input 
                          type="emailid" 
                          className="msger-input"
                          id='email'
                          placeholder={user?.email}
                          onChange={(e) => handleFormFieldChange("email",e)}
                           />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="card-footer">
              <div className="setting-btn">
                <button className="select-plan" onClick={() => updateUser()}>
                  Update
                </button>
                <button className="on-select-plan select-plan">
                  Cancel
                </button>
              </div>
            </div>
          </div>
          {
            userMembership && userMembership.membershipId != 0 && (
              <div className="container card p-0">
                <div className="card-header">
                  <h3 className="text-white">Membership</h3>
                </div>
                <div className="card-body px-sm-4 px-3">
                  <div className="my-account">
                    <form className="msger-inputarea md-0">
                      <div className="row">
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label for="firstname" className="form-label">
                              Membership Plan
                            </label>
                            <input 
                              type="email" 
                              className="msger-input"
                              id='firstname'
                              placeholder={userMembership.membershipId == 1 ?
                                "One Month" : userMembership.membershipId == 2 ?
                                "Six Months" : userMembership.membershipId == 3 ?
                                "One Year" : ""
                              }
                              
                              />
                          </div>
                        </div>
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label for="lastname" className="form-label">
                              Membership Cost
                            </label>
                            <input 
                              type="email" 
                              className="msger-input"
                              id='lastname'
                              placeholder={userMembership.membershipId == 1 ?
                                "1 Matic" : userMembership.membershipId == 2 ?
                                "3 Matic" : userMembership.membershipId == 3 ?
                                "5 Matic" : ""
                              }
                              />
                          </div>
                        </div>
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label for="emailid" className="form-label">
                              Email ID
                            </label>
                            <input 
                              type="emailid" 
                              className="msger-input"
                              id='email'
                              placeholder={userMembership.id}
                              />
                          </div>
                        </div>
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label for="emailid" className="form-label">
                              Membership Expired
                            </label>
                            <input 
                              type="emailid" 
                              className="msger-input"
                              id='email'
                              placeholder={`${userMembership.expireDate || ""}`}
                              onChange={(e) => handleFormFieldChange("email",e)}
                              />
                          </div>
                        </div>
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label for="emailid" className="form-label">
                              Address
                            </label>
                            <input 
                              type="emailid" 
                              className="msger-input"
                              id='email'
                              placeholder={userMembership.addressUser}
                              onChange={(e) => handleFormFieldChange("email",e)}
                              />
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )
          }
          <div className="container card p-0">
            <div className="card-header">
              <h3 className="text-white">
                Change Password
              </h3>
            </div>
            <div className="card-body px-sm-4 px-3">
            <div className="my-account">
                    <form className="msger-inputarea md-0">
                      <div className="row">
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label htmlFor="firstname" className="form-label">
                              New Password
                            </label>
                            <input 
                              type="password" 
                              className="msger-input"
                              id='firstname'
                              placeholder={"New Password"}
                              onChange={(e) => handleFormFieldChange("password",e)}
                              />
                          </div>
                        </div>
                        <div className="col-sm-6 col-12">
                          <div className="mb-3">
                            <label htmlFor="lastname" className="form-label">
                              Confirm Password
                            </label>
                            <input 
                              type="password" 
                              className="msger-input"
                              id='lastname'
                              placeholder={"confirm password"}
                              onChange={(e) => handleFormFieldChange("passwordConfirm",e)}
                              />
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
            </div>
            <div className="card-footer">
              <div className="setting-btn">
                <button className="select-plan" onClick={() => updateUser()}>
                  Update password
                </button>
                <button className="on-select-plan select-plan">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
  </div>
  )
}

export default Sitting