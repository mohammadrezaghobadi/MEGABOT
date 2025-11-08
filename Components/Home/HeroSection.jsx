import React from 'react'
import { FaVideo,FaStar } from "react-icons/fa"

const HeroSection = () => {
  return (
    <section className="home-section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="home-content">
              <div className="bg-effect">
                <img src="assets/images/home/home-bg.gif" alt="" className="img-fluid bg-gif" />
                <img src="assets/images/home/1.png" alt="" className="img-fluid effect1 rotate-effect" />
                <img src="assets/images/home/2.svg" alt="" className="img-fluid effect2 rotate-effect" />
              </div>
              <div>
                <h1>USE MEGABOT TO {" "} <div className='title-effect'>
                  <img src='assets/images/title-effect.png' alt=''/>
                  <span>SIMPLIFY </span>
                  </div>
                  {" "}
                  YOUR LIFE
                </h1>
                <p>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                  Quisquam blanditiis repudiandae vitae nam alias aliquid eos 
                  quod excepturi! Accusantium quibusdam dignissimos dolorem. 
                  Deleniti quis possimus minima, nisi ut earum ratione.
                </p>
                <a data-cursor="pointer" href='#' className="start-link">
                  <FaVideo />
                  Start free trail
                </a>
              </div>
            </div>
            <div className="home-laptop px-md-0 px-3">
              <div className="laptop-sec position-relative">
                <div className="hand-sec">
                  <img src="assets/images/home/hand.png" 
                  alt="hand" 
                  className="img-fluid left-hand" />
                  <img src="assets/images/home/hand.png" 
                  alt="hand" 
                  className="img-fluid right-hand" />
                  <img src="assets/images/home/finger.png" 
                  alt="hand" 
                  className="img-fluid left-finger" />
                  <img src="assets/images/home/finger.png" 
                  alt="hand" 
                  className="img-fluid right-finger" />
                </div>
                <img className='img-fluid laptop-img' src='assets/images/home/laptop.png' />
              </div>
              <div className="home-info">
                <ul className="info-list">
                  <li>Ask anything</li>
                  <li>Generate anything</li>
                  <li>Translate anything</li>
                </ul>
                <ul className="star-rating">
                  {
                    [1,2,3,4,5].map((el, i) => (
                      <li key={i}>
                        <FaStar />
                      </li>
                    ))
                  }
                </ul>
                <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos, quia.</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection