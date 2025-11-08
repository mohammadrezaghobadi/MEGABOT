import React from 'react'

const Price = () => {

  const priceTable = [
    {
      title: "Weekly Plan",
      price: "1 Metic",
      items: [
        {
          icon: "arrow",
          item: "Intelligent Ai ChatBot"
        },
        {
          icon: "arrow",
          item: "Unlimated answer of question"
        },
        {
          icon: "arrow",
          item: "Avoid buying coin forever"
        },
        {
          icon: "arrow",
          item: "No ad in background"
        },
        {
          icon: "arrow",
          item: "Early access to new features"
        }
      ]
    },
    {
      title: "Monthly Plan",
      price: "3 Metic",
      items: [
        {
          icon: "arrow",
          item: "Intelligent Ai ChatBot"
        },
        {
          icon: "arrow",
          item: "Unlimated answer of question"
        },
        {
          icon: "arrow",
          item: "Avoid buying coin forever"
        },
        {
          icon: "arrow",
          item: "No ad in background"
        },
        {
          icon: "arrow",
          item: "Early access to new features"
        },
        {
          icon: "arrow",
          item: "15+ new category"
        }
      ]
    },
    {
      title: "Lifetime Plan",
      price: "5 Metic",
      items: [
        {
          icon: "arrow",
          item: "Intelligent Ai ChatBot"
        },
        {
          icon: "arrow",
          item: "Unlimated answer of question"
        },
        {
          icon: "arrow",
          item: "Avoid buying coin forever"
        },
        {
          icon: "arrow",
          item: "No ad in background"
        },
        {
          icon: "arrow",
          item: "Early access to new features"
        }
      ]
    }
  ]

  return (
    <section className="pricing-section section-b-space">
      <div className="container">
        <div className="title-horizontal">
          <h2>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis, ratione.</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sapiente perferendis eos mollitia, necessitatibus ullam rerum deserunt vero ipsa dolores laborum eum, amet, nam quod? Quam veritatis sit beatae sapiente incidunt?</p>
        </div>
        <div className="row pricing-row g-xl-5 g-4 justify-content-center">
          {
            priceTable.map((price,i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div className="pricing-box">
                  <img src="assets/svg/handing.svg" alt="" className="img-fluid handing-cls" />
                    <div className="pricing-top">
                    <img src="assets/svg/pricing/pricing-top.svg" alt="" className="img-fluid pricing-bg" />
                    <img src="assets/svg/pricing/weekly.svg" alt="" className="img-fluid" />
                    <h3>{price.title}</h3>
                  </div>
                  <div className="pricing-mid">
                    <div className="clip-path-content">
                      <div>
                        <h2>{price.price}</h2>
                        <h4>/ Only</h4>
                      </div>
                    </div>
                  </div>
                  <div className="pricing-content">
                    <div className="clip-path-content">
                      <ul>
                        {
                          price.items.map((item,i) => (
                            <li>
                              <img src={`assets/svg/${item.icon}.svg`} alt='arrow' className='img-fluid' />
                              <h4>{item.item}</h4>
                            </li>
                          ))
                        }
                      </ul>
                      <a href="#" data-cursor="pointer" className="pricing-link">
                        Chose plan
                      </a>
                    </div>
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

export default Price