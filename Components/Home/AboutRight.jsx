import React from 'react'

const AboutRight = () => {
  const listData = [
    {
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, est?"
    },
    {
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, est?"
    },
    {
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, est?"
    }
  ]
  return (
    <section className="about-section right-version section-b-space section-mb-space">
      <div className="bg-effect"></div>
        <div className="container">
          <div className="row g-md-5 g-4">
            <div className="col-lg-6">
              <div className="about-img">
                <img src='assets/svg/character/2.svg' className='img-fluid' alt='about' />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <div>
                  <div className="title">
                    <span className="number-pattern">02.</span>
                    <h2 className="text-white">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, repellendus?
                    </h2>
                  </div>
                  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe in id ratione explicabo incidunt illum maiores nesciunt? Nam animi ipsum accusantium error, quaerat fugit laborum, tempora facere dignissimos, beatae odio!</p>
                  <ul>
                    {
                      listData.map((list, i) => (
                        <li key={i}>
                          <img src='assets/svg/tick.svg' alt='tick' />
                          {list.description}
                        </li>
                      ))
                    }
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}

export default AboutRight