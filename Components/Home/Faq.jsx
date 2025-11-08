import React from 'react'

const Faq = () => {
  return (
    <section className="faq-section">
      <div className="container">
        <div className="title-basic">
          <h2 className="text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </h2>
        </div>
        <div className="accordion" id='accordionPanelsStayOpenExample'>
          {
            [1,2,3,4,5,6].map((item,i) => (
              <div className="accordion-item">
                <h2 className="accordion-header" id='panelsStayOpen-headingOne'>
                  <button className='accordion-button' type='button'
                  data-cursor="pointer"
                  data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseOne" 
                  aria-controls='panelsStayOpen-collapseOne' aria-expanded="true"
                  >
                    Is the content unique ?
                  </button>
                </h2>
                <div className="accordion-collapse collapseOne"
                id='panelsStayOpen-collapseOne' aria-labelledby='panelsStayOpen-headingOne'>
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Est velit distinctio quia dignissimos labore nostrum a, id non facilis ducimus. Dicta rem molestias harum ipsum? Optio perspiciatis ex voluptates fuga.
                    </p>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}

export default Faq