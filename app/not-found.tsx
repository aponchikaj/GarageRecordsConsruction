/* eslint-disable @typescript-eslint/no-unused-expressions */
'use client'

import Image from "next/image";
import Link from "next/link";
import image from './assets/images/garageRecordsVinyl.png'
import { useState } from "react";

export default function NotFound() {

    const [spin,setSpin] = useState(false)
    return (
        <main className="flex flex-col items-center justify-center h-screen ">
            <Image src={image} alt="image" className={`w-[150px] md:w-[200px] lg:w-[250px] animate-none  ${spin ? "animate-spin" : ""}`} onClick={()=>{spin == true ? setSpin(false) : setSpin(true)}} />
            <h1 className="text-6xl md:text-[105px] font-title">404</h1>
            <p className="text-xl mt-4 font-title">Page Not Found</p>
            <Link href={'/'}><button className="underline my-[10px] ">Main Page</button></Link>
        </main>
    );
}