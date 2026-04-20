import React, { lazy } from 'react'
import Navbar from '../Components/Navbar'
import { Head } from '@inertiajs/react';
import mainVideo from '../../assets/main_vidio.mp4';

const Home = () => {
  return (
    <>
      <Head title="Beranda | Telusur Djember" />
      <Navbar />

      <main className="relative min-h-[auto] md:min-h-screen bg-[#FDFDFC] flex flex-col items-center justify-start md:justify-center pt-0 md:pt-28 pb-0 md:pb-12 px-0 md:px-6 overflow-hidden font-poppins">
        
        <div className="relative z-10 rounded-none md:rounded-[2.5rem] overflow-hidden shadow-none border-none md:border-[8px] border-white bg-white w-full max-w-5xl lg:max-w-6xl aspect-[3/4] md:aspect-video transform md:group-hover:-translate-y-3 transition-all duration-700 ease-out">
              

              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-all duration-1000 ease-out"
                poster="https://images.pexels.com/photos/16082490/pexels-photo-16082490.jpeg?auto=compress&cs=tinysrgb&w=800"
              >

                <source src={mainVideo} type="video/mp4"  />
                Your browser does not support HTML5 video.
              </video>


              <div className="md:hidden absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none z-10"></div>

            </div>
      </main>


      <section className="relative w-full pt-4 md:pt-24 pb-20 md:pb-24 px-6 bg-white overflow-hidden font-poppins">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          

          <div className="flex-1 w-full text-center md:text-left z-10">
            <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-3">Tentang Komunitas</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1b1b18] leading-[1.1] mb-6">
              Apa itu <br />
              <span className="font-latin font-normal  text-[3rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] mt-1 inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-400">TelusurDjember?</span>
            </h3>
            
            <p className="text-lg text-gray-500 leading-relaxed font-light mb-6">
              <strong className="font-medium text-gray-700">Telusur Djember</strong> adalah komunitas pelestari budaya yang berdedikasi untuk merawat dan mengenalkan 
              kekayaan peninggalan arsitektur era kolonial serta kearifan lokal di Kabupaten Jember, Jawa Timur.
            </p>
            <p className="text-lg text-gray-500 leading-relaxed font-light mb-8">
              Kami aktif menginisiasi perjalanan sejarah (<i>heritage walk</i>), wisata edukasi, dan ruang diskusi 
              terbuka bagi generasi muda untuk menumbuhkan kembali rasa bangga terhadap warisan peninggalan leluhur nusantara.
            </p>
            
            <button className="inline-flex items-center gap-2 font-medium text-[#1b1b18] pb-1 border-b-2 border-orange-500 hover:text-orange-600 transition-colors">
              Baca Selengkapnya
              <svg className="w-5 h-5 transition-transform duration-300 transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </button>
          </div>


          <div className="flex-1 w-full relative">

            <div className="absolute top-[20%] right-[10%] w-[70%] h-[70%] bg-orange-100 rounded-full blur-[100px] opacity-80 z-0"></div>
            

            <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
              <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6 mt-8 sm:mt-12">
                <img src="https://images.pexels.com/photos/10121404/pexels-photo-10121404.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Jember Culture" className="w-full h-32 sm:h-56 object-cover rounded-2xl sm:rounded-3xl shadow-xl hover:-translate-y-2 transition-transform duration-500" />
                <img src="https://images.pexels.com/photos/2034606/pexels-photo-2034606.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Historic Detail" className="w-full h-48 sm:h-72 object-cover rounded-2xl sm:rounded-3xl shadow-lg hover:-translate-y-2 transition-transform duration-500" />
              </div>
              <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6">
                <img src="https://images.pexels.com/photos/3974395/pexels-photo-3974395.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Heritage Building" className="w-full h-48 sm:h-72 object-cover rounded-[2rem] sm:rounded-[3rem] shadow-xl hover:-translate-y-2 transition-transform duration-500" />
                <img src="https://images.pexels.com/photos/11281694/pexels-photo-11281694.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Local Culture" className="w-full h-32 sm:h-56 object-cover rounded-2xl sm:rounded-3xl shadow-lg hover:-translate-y-2 transition-transform duration-500" />
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default Home;