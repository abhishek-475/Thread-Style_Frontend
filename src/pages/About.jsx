import React from 'react'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsletterBox'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum ipsa quis ut excepturi, incidunt, fugit ipsam placeat est temporibus tempore animi aspernatur, eum fuga architecto. Soluta aperiam pariatur similique quisquam.</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam porro itaque quo, quos, repellendus, commodi dolorum necessitatibus mollitia suscipit earum omnis vel! Atque voluptatibus illo obcaecati saepe debitis hic consectetur?</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque error neque suscipit, nostrum est recusandae autem consectetur veniam blanditiis. Adipisci numquam fugit minima culpa laborum consectetur, quos fugiat magni dolorem!</p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Quality Assurance</b>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea, quos earum, beatae nisi sequi expedita, harum alias sint incidunt totam ex iure placeat quaerat nostrum esse numquam sit exercitationem cumque!</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Convenience</b>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores, ea ab incidunt voluptatem, maiores rerum eligendi fugit porro officiis vel doloribus necessitatibus earum quia. Hic inventore qui odio maiores repellendus!</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Exceptional Customer service:</b>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis atque sint dolor labore? Perferendis cumque dignissimos amet, laudantium nulla deserunt expedita fugiat, tenetur dolore omnis dolorum est nostrum delectus doloremque.</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About
