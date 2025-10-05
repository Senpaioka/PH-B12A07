function Hero({progress, resolve}) {

    return(
        <div className="w-10/12 mx-auto py-10">
            <div className="hero_main flex items-center justify-between flex-wrap text-center gap-5">

                <div className="banner-left flex-1 min-w-[250px] bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-md">
                    <div className="bg-multiple w-full py-15">
                        <h1 className='text-2xl'>In-Progress</h1>
                        <h3 className='text-5xl font-bold mt-5'>{progress}</h3>
                    </div>
                </div>

                <div className="banner-right flex-1 min-w-[250px] bg-linear-to-r from-[#02A53B] to-[#0B5E06] text-white rounded-md">
                    <div className="bg-multiple w-full py-15">
                        <h1 className='text-2xl'>Resolved</h1>
                        <h3 className='text-5xl font-bold mt-5'>{resolve}</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero;