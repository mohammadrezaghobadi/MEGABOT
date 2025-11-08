import React from 'react'
import { BsBoxArrowRight } from "react-icons/bs"

const Feature = () => {

  const items = [
    {
      title: "Code Generator",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "code.svg",
          style: "outline-icon"
        },
        {
          icon: "code-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "ASO Expert",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "play.svg",
          style: "outline-icon"
        },
        {
          icon: "play-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "Inst Caption",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "insta.svg",
          style: "outline-icon"
        },
        {
          icon: "insta-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "Email Generator",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "mail.svg",
          style: "outline-icon"
        },
        {
          icon: "mail-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "Hashtag Writer",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "hashtag.svg",
          style: "outline-icon"
        },
        {
          icon: "hashtag-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "E-Commerce",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "box.svg",
          style: "outline-icon"
        },
        {
          icon: "box-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "Ads & Marketing",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "marketing.svg",
          style: "outline-icon"
        },
        {
          icon: "marketing-bold.svg",
          style: "bold-icon"
        }
      ]
    },
    {
      title: "YouTube",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. In iste qui consequuntur ipsa, sit nemo maiores ea laboriosam quia deleniti aspernatur, eum ducimus saepe quaerat reiciendis, ex ipsum dolore non.",
      icons: [
        {
          icon: "marketing.svg",
          style: "outline-icon"
        },
        {
          icon: "marketing-bold.svg",
          style: "bold-icon"
        }
      ]
    }
  ]

  return (
    <section className="feature-section section-b-space">
      <div className="bg-effect">
        <img 
          src='assets/images/feature.gif'
          alt=''
          className='img-fluid feature-left'
        />
        <img 
          src='assets/images/feature.gif'
          alt=''
          className='img-fluid feature-right'
        />
        <img 
          src='assets/images/feature-bg.png'
          alt=''
          className='img-fluid feature-bg'
        />
        <span className='round-effect'></span>
      </div>
      <div className="container">
        <div className="title-basic">
          <h2>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum, a.</h2>
        </div>
        <div className="swiper featureSlider">
          <div className="swiper-wrapper">
            <div className="swiper-slider">
              <div className="row g-lx-5 g-4">
                {
                  items.map((item,i) => (
                    <div key={i} className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="feature-box">
                        <div className="feature-top">
                          <div className="feature-icon">
                            {
                              item.icons.map((icon,i) => (
                                <img key={i} src={`assets/svg/feature/${icon.icon}`}
                                className={`img-fluid ${icon.style}`} alt='icon' />
                              ))
                            }
                          </div>
                          <h3>{item.title}</h3>
                        </div>
                        <h4>{item.description}</h4>
                        <div className='link-overflow' data-cursor="pointer">
                          <a href='#'>
                            Read more 
                            <BsBoxArrowRight />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Feature