
const Hero = () => {
  return (
    <div className="my-40 flex flex-col items-center w-full ">
        <h1 className="text-7xl font-bold tracking-tight max-w-3xl leading-tight text-center bg-clip-text text-transparent
        bg-linear-to-b from-neutral-50 to-neutral-500
        ">Unleash the power of intuitive finance</h1>
        
        <p className="text-neutral-500 text-xl font-cursive max-w-3xl text-center mx-auto mt-10 selection:bg-white">Say goodbye to the <span className="text-primary">outdated</span> financial tools. Every small business owner, 
            regardless of the background, can now manage their business like a pro. Simple.
             Intuitive. And never <span className="text-primary">boring</span>.
        </p>
        
        <div className="flex justify-center mt-8 w-full max-w-lg ">
            
            <input type="text" className="flex-1 border border-neutral-700  
             focus:ring-1 focus:ring-primary focus:outline-none
             transition duration-200 rounded-xl mx-4 placeholder-neutral-500 
             text-white px-4" placeholder="Enter your email"/>
            
            <button className="relative rounded-xl cursor-pointer border border-neutral-700 px-4 py-2 text-white">
                <div className="absolute w-full h-px bg-linear-to-r from-transparent via-primary to-transparent 
                -bottom-px inset-x-0"></div>
                Join Waitlist</button>
        </div>

    </div>
  )
}

export default Hero
