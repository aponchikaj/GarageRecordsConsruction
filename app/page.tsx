/* eslint-disable @typescript-eslint/no-unused-expressions */
'use client'

import { useState } from 'react';
import image from './assets/images/garageRecordsVinyl.png'
import igIcon from './assets/images/ig.svg'
import Image from 'next/image';

export default function Home() {

  const [spin,setSpin] = useState(false)

  return (
    <main className="w-full h-screen flex items-center justify-center">
      
      <section className="flex flex-col items-center text-center justify-center gap-2">
        <section className='p-[10px] flex items-center justify-center'>
          <Image src={image} alt="image" className={`w-[200px] md:w-[300px] lg:w-[400px] animate-none  ${spin ? "animate-spin" : ""}`} onClick={()=>{spin == true ? setSpin(false) : setSpin(true)}} />
        </section>
        <section className='text-center flex flex-col items-center justify-center p-[10px] text-center'>
          <h1 className='font-title text-2xl md:text-[35px]'>GARAGE RECORDS</h1>
          <h2 className='text-xl md:text-3xl'>COMING SOON...</h2>
        </section>
        <ul>
          <a href="https://www.instagram.com/garagereclabel"><Image src={igIcon} alt='Instagram' className='w-[20px]'></Image></a>
        </ul>
      </section>

    </main>
  );
}
