import React from 'react'
import { MdPaid } from 'react-icons/md';
import { BiMenu } from 'react-icons/bi';


import { useStateContext } from "../../Context/index"

const Subscription = () => {

  const { contractMemberShip, buyMembership } = useStateContext();

  const callMembership = async (membership_id) => {
    const bookMembership = await buyMembership(membership_id);
  }

  return (
    <div 
      className='tab-pane fade'
      id='subscription'
      role='tabpanel'
      aria-labelledby='subscription'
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
            <h3>Subscription</h3>
            </div>
            <a className='premium-btn' href='/' data-cursor="pointer">
              <i className='iconsax' data-icon="crown-2"></i>
              <MdPaid /> Get <span>premium</span>
            </a>
          </div>
          <div className='main-section'>
            <div className='container card p-0'>
              <div className='card-header'>
                <h3 className='text-white'>Choose Period Of Plan</h3>
                <div className="header-option d-none d-md-flex">
                  <label htmlFor="currency" className="form-label text-white">
                    Currency
                  </label>
                  <select name="" id="currency" aria-label="Default select example" className="form-select">
                    <option selected>US Dollar</option>
                    <option value="1">EURO</option>
                    <option value="2">YUAN</option>
                  </select>
                </div>
              </div>
              <div className="card-body px-sm-4 px-3">
                <div className="row justify-content-center">
                  {
                    contractMemberShip?.map((membership, i) => (
                      <div key={i + 1} className="col-xl-4 col-md-6 col-12">
                        <div className="card inner-card">
                          <div className="card-header">
                            <img src={`assets/svg/pricing/${
                                membership.membership_name == "One Month" ? "weekly.svg" 
                                : membership.membership_name == "Six Months" ? "monthly.svg" : 
                                "yearly.svg"
                              }`} 
                              alt="" className="img-fluid" />
                              <h4 className='text-white md-0'>
                                {membership.membership_name}
                              </h4>
                          </div>
                          <div className="card-body">
                            <h3>{membership.membership_cost}</h3>
                            <ul>
                              <li>Intelligent AI Chatbot</li>
                              <li>Intelligent AI Chatbot</li>
                              <li>Intelligent AI Chatbot</li>
                              <li>Intelligent AI Chatbot</li>
                              <li>Intelligent AI Chatbot</li>
                            </ul>
                            <button className="select-plan" onClick={
                              (e) => callMembership(membership.membership_id)
                            }>
                              Select this plan
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  }
                </div>
                <div className="subscription-continue">
                  <button className="no-select-plan select-plan">
                    Continue
                  </button>
                  <a href="#" className="text-white">
                    Continue with limited version
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Subscription