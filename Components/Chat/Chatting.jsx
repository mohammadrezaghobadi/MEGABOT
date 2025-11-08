import React from 'react'
import {Sidebar,Chat,Help,History,Subscription,Sitting} from "./index"

const Chatting = () => {
  return (
    <section className='chatting-wrapper pt-0'>
      <Sidebar />
      <div className='tab-content'>
        <Chat />
        <History />
        <Subscription />
        <Help />
        <Sitting />
      </div>
    </section>
  )
}

export default Chatting
