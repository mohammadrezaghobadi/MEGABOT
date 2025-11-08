import React from 'react'
import { BsArrowUpRight } from "react-icons/bs"

const Service = () => {

  const features = [
    {
      title: "Copy write",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      image: "service-title.svg",
      icons: [
        {
          icon: "copy.svg",
          style: "outline-icon"
        },
        {
          icon: "copy-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "Digital marketers",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      image: "service-title.svg",
      icons: [
        {
          icon: "graph.svg",
          style: "outline-icon"
        },
        {
          icon: "graph-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "SEO sepiaList",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      image: "service-title.svg",
      icons: [
        {
          icon: "search.svg",
          style: "outline-icon"
        },
        {
          icon: "search-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "Content marker",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      image: "service-title.svg",
      icons: [
        {
          icon: "text.svg",
          style: "outline-icon"
        },
        {
          icon: "text-bold.svg",
          style: "bold-icon"
        }
      ]
    }
  ]

  return (
    <div className='service-section section-b-space'>
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6">
            <div className="row g-4 service-row">
              {
                features.map((feature,i) => (
                  <div key={i} className="col-sm-6">
                    <div className="service-box">
                      <div className="service-icon">
                        {
                          feature.icons.map((icon,i) => (
                            <img 
                            key={i} 
                            src={`assets/svg/service/${icon.icon}`}
                            className={`img-fluid outline-icon ${icon.style}`} />
                          ))
                        }
                      </div>
                      <div className="service-content">
                        <h3>
                          <img src={`assets/svg/${feature.image}`} className='img-fluid' />
                          {feature.title}
                        </h3>
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
          <div className="col-lg-6">
            <div className="service-info">
              <div>
                <div className="title">
                  <h2>For All Kind Of Creators</h2>
                  <h3>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem, voluptatibus.</h3>
                </div>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                  Ad, mollitia quis beatae obcaecati cupiditate sint! Itaque 
                  eius asperiores illum, eveniet aliquid perspiciatis consectetur 
                  doloremque dolor laboriosam perferendis atque aliquam impedit.
                </p>
                <a href="#" data-cursor="pointer" className="btn-arrow">
                  <div className="icon-arrow">
                    <BsArrowUpRight />
                  </div>
                  View all
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Service