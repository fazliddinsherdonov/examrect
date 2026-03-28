import React from 'react'
import Popular1 from '../assets/Popular1.png'
import Popular2 from '../assets/Popular2.png'
import Popular3 from '../assets/Popular3.png'

const Popular = () => {
    return (
        <section className='px-20 py-17.5'>
            <h1 className=' font-bold text-[36px]'>Popular blogs</h1>
            <div>
                <img src={Popular1} alt="" />
            </div>
            <div>
                <img src={Popular2} alt="" />
                <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, ab? Corporis.</h1>
            </div>
            <div>
                <img src={Popular3} alt="" />
            </div>

        </section>
    )
}

export default Popular