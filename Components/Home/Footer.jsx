import React from 'react'

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-row">
          <div className="footer-main">
            <a href="#" className="footer-logo">
              <img src="assets/images/logo.svg" alt="" className="img-fluid" />
            </a>
            <h3>SUBSCRIBE TO OUR NEWS LATTER</h3>
            <form>
              <div className="input-group">
                <input type='email'
                id='exampleFormControlInput1'
                placeholder='Enter your mail'
                className='form-control' />
                <a href="#" data-cursor="pointer" className="btn-basic">
                  Subscribe
                </a>
              </div>
            </form>
            <ul className="social-link">
              <li>
                <a href='#' data-cursor="pointer">
                  <img src='assets/svg/social/fb.svg' alt='' className='img-fluid' />
                </a>
              </li>
              <li>
                <a href='#' data-cursor="pointer">
                  <img src='assets/svg/social/linkedin.svg' alt='' className='img-fluid' />
                </a>
              </li>
              <li>
                <a href='#' data-cursor="pointer">
                  <img src='assets/svg/social/insta.svg' alt='' className='img-fluid' />
                </a>
              </li>
              <li>
                <a href='#' data-cursor="pointer">
                  <img src='assets/svg/social/twitter.svg' alt='' className='img-fluid' />
                </a>
              </li>
            </ul>
          </div>
          <div className="link-section">
            <div className="footer-title">
              <img src='assets/svg/star.svg' alt='star' className='img-fluid' />
              Quick Link
            </div>
            <div className="footer-content">
              <ul>
                <li>
                  <a href='#' data-cursor="pointer">Home</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Service</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Pricing</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Content Us</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="link-section">
            <div className="footer-title">
              <img src='assets/svg/star.svg' alt='star' className='img-fluid' />
              Our service
            </div>
            <div className="footer-content">
              <ul>
                <li>
                  <a href='#' data-cursor="pointer">Generate</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Find Image</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Email Writer</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Social media</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="link-section">
            <div className="footer-title">
              <img src='assets/svg/star.svg' alt='star' className='img-fluid' />
              Our Company
            </div>
            <div className="footer-content">
              <ul>
                <li>
                  <a href='#' data-cursor="pointer">Login</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Blog Listing</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Blog</a>
                </li>
                <li>
                  <a href='#' data-cursor="pointer">Contract</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-copyright">
          <h2 className='text-white'>@2023 All the Copyright Reserved.</h2>
          <ul className="footer-links">
            <li>
              <a href='#'>Privacy Policy</a>
            </li>
            <li>
              <a href='#'>Terms & Condition</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer