'use client'
import { useState, useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'

export default function Home() {
  // State management
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showStickySignup, setShowStickySignup] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [activeTab, setActiveTab] = useState('register')
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  // Benefits data
  const benefits = [
    {
      icon: 'fas fa-stopwatch',
      title: 'Save Hours',
      description:
        'Build 10 ad sets in 3-5 minutes instead of 30-90 minutes manually.',
    },
    {
      icon: 'fas fa-lock',
      title: 'Secure Your Accounts',
      description:
        'No need to share ad accounts with VAs. Keep everything under your control.',
    },
    {
      icon: 'fas fa-sync-alt',
      title: 'Batch Processing',
      description:
        'Create all your ad sets at once instead of one-by-one in Ads Manager.',
    },
  ]

  // Handle scroll for sticky button
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setShowStickySignup(window.scrollY > 300)
      }
    }

    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setShowStickySignup(true)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  // Open popup with specific tab
  const openPopup = (tab = 'register') => {
    setActiveTab(tab)
    setShowPopup(true)
  }

  // Close popup
  const closePopup = () => {
    setShowPopup(false)
  }

  // Handle video play
  const handleVideoPlay = () => {
    setIsVideoPlaying(true)
  }

  // Handle video close
  const handleVideoClose = () => {
    setIsVideoPlaying(false)
  }

  return (
    <>
      <Head>
        <title>QuickCampaigns - Build Facebook Ad Sets in Minutes</title>
        <meta
          name='description'
          content='Stop wasting time building ad sets manually. Create 10 ad sets in 2 minutes with QuickCampaigns.'
        />
      </Head>

      <div className='min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 text-gray-900 font-poppins px-4 pb-20 relative overflow-x-hidden'>
        {/* Mobile Navigation */}
        <div className='fixed top-0 left-0 w-full bg-gradient-to-br from-blue-50 to-gray-50 z-50 p-4 flex justify-between items-center md:hidden shadow-sm'>
          <div className='company-logo2'>
            <Image
              src='/assets/images/logo.png'
              alt='QuickCampaigns Logo'
              width={120}
              height={48}
            />
          </div>
          <button
            className='menu-toggle text-indigo-600 text-2xl bg-transparent border-none cursor-pointer'
            onClick={toggleMobileMenu}
            aria-label='Toggle menu'
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed bottom-0 left-0 w-full bg-white p-4 shadow-lg transition-transform duration-300 z-40 ${
            mobileMenuOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <a
            href='#'
            className='google-btn'
            onClick={(e) => {
              e.preventDefault()
              openPopup('register')
            }}
          >
            🚀 Click Here To See How It Works & Try For FREE
          </a>
        </div>

        {/* Sticky Signup Button (Mobile Only) */}
        <div
          className={`fixed bottom-0 left-0 w-full bg-white p-3 shadow-lg z-40 transition-all duration-300 ${
            showStickySignup ? 'translate-y-0' : 'translate-y-full'
          } md:hidden`}
        >
          <a
            href='#'
            className='google-btn text-sm'
            onClick={(e) => {
              e.preventDefault()
              openPopup('register')
            }}
          >
            🚀 Click Here To See How It Works <br /> & Try For FREE
          </a>
        </div>

        {/* Main Content */}
        <div className='container max-w-6xl mx-auto pt-16 md:pt-8'>
          {/* Logo and Tagline */}
          <div className='company-logo2 hidden md:flex justify-center my-4'>
            <Image
              src='/assets/images/logo.png'
              alt='QuickCampaigns Logo'
              width={200}
              height={80}
            />
          </div>
          <div className='tagline text-center font-bold text-lg md:text-xl mb-6'>
            Build Facebook Ad Sets in Minutes, Not Hours
          </div>

          {/* Button Group */}
          <div className='button-group flex gap-3 justify-center mb-8'>
            <button
              className='btn bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors'
              onClick={() => openPopup('register')}
            >
              Register (It's Free)
            </button>
            <button
              className='btn bg-white text-indigo-600 border border-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors'
              onClick={() => openPopup('login')}
            >
              Login
            </button>
          </div>

          {/* Funnel Card */}
          <div className='funnel-card bg-white rounded-2xl shadow-xl overflow-hidden border border-indigo-100 mb-6'>
            {/* Hero Section */}
            <div className='hero flex flex-col md:flex-row p-5 md:p-10 bg-gradient-to-b from-gray-50 to-blue-50'>
              <div className='hero-content order-1 md:order-1 md:pr-10 md:w-1/2'>
                <h1 className='text-3xl md:text-4xl font-bold mb-4 text-center md:text-left relative'>
                  Stop Wasting Time Building Ad Sets{' '}
                  <span className='highlight'>Manually</span>
                  <span className='beta-badge absolute md:static md:ml-4'>
                    FREE BETA
                  </span>
                </h1>
                <p className='subheading text-gray-700 mb-6 text-center md:text-left'>
                  We're in beta mode! Use QuickCampaigns completely free with no
                  charges.
                </p>

                {/* Mobile Hero Image */}
                <div className='mobile-hero-image order-3 md:hidden mb-8'>
                  <div className='gif-container mx-auto rounded-xl overflow-hidden shadow-lg'>
                    <div className='video-title bg-indigo-600 text-white p-2 text-center font-bold'>
                      10 Ad Sets Built in 2 Minutes
                    </div>
                    <Image
                      src='/assets/images/demo.gif'
                      alt='Demo animation'
                      width={400}
                      height={500}
                      className='w-full h-full object-cover'
                    />
                  </div>
                </div>

                {/* Signup Box */}
                <div className='signup-box bg-white p-6 rounded-xl shadow-md border border-indigo-100 mb-8 md:mb-0'>
                  <h2 className='text-2xl font-bold mb-3'>One-Click Sign Up</h2>
                  <p className='text-gray-600 mb-4'>
                    No credit card required. Free forever during beta.
                  </p>

                  <a
                    href='#'
                    className='google-btn'
                    onClick={(e) => {
                      e.preventDefault()
                      openPopup('register')
                    }}
                  >
                    🚀 Click Here To See How It Works
                  </a>

                  <p className='free-note text-green-500 font-semibold mt-3'>
                    100% Free - No Charges in Beta
                  </p>

                  <div className='demo-note mt-4'>
                    <i className='fas fa-lightbulb mr-2'></i> After signing up,
                    you'll see a live demo that shows exactly how to use
                    QuickCampaigns!
                  </div>
                </div>
              </div>

              {/* Desktop Hero Image */}
              <div className='hero-image order-3 hidden md:block md:w-1/2'>
                <div className='gif-container rounded-xl overflow-hidden shadow-lg'>
                  <div className='video-title bg-indigo-600 text-white p-2 text-center font-bold'>
                    10 Ad Sets Built in 2 Minutes
                  </div>
                  <Image
                    src='/assets/images/demo.gif'
                    alt='Demo animation'
                    width={400}
                    height={500}
                    className='w-full h-full object-cover'
                  />
                </div>
              </div>
            </div>

            {/* Benefits Section */}
            <div className='benefits bg-gradient-to-br from-indigo-50 to-cyan-50 p-8 md:p-12 text-center'>
              <h2 className='section-title'>Why You'll Love QuickCampaigns</h2>

              <div className='benefit-cards grid grid-cols-1 md:grid-cols-3 gap-6 mt-8'>
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className='benefit-card bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-indigo-100 hover:-translate-y-1 transition-transform'
                  >
                    <div className='benefit-icon text-indigo-600 text-4xl mb-4'>
                      <i className={benefit.icon}></i>
                    </div>
                    <h3 className='text-xl font-bold mb-3'>{benefit.title}</h3>
                    <p className='text-gray-600'>{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Section */}
            <div className='testimonial bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-8 md:p-12 relative overflow-hidden'>
              <div className='absolute inset-0 opacity-10 bg-dots'></div>
              <h2 className='section-title text-white'>
                Why I Created QuickCampaigns
              </h2>

              <div className='quote max-w-3xl mx-auto bg-white bg-opacity-10 p-6 rounded-xl mb-6'>
                "Building ad sets took forever, especially with anti-detect
                browsers. I couldn't trust VAs with my ad accounts.
                QuickCampaigns was born from my own frustration. Now I can
                create 10 ad sets in minutes without being glued to my screen!"
              </div>

              <p className='author text-cyan-300 font-semibold'>
                - Founder, QuickCampaigns.io
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className='cta-section bg-gradient-to-br from-indigo-50 to-cyan-50 p-8 md:p-12 flex justify-center'>
            <div className='cta-box bg-white p-8 rounded-xl shadow-md border border-indigo-100 text-center max-w-2xl'>
              <h2 className='text-2xl md:text-3xl font-bold mb-4'>
                Ready to Save Hours on Campaign Setup?
              </h2>
              <p className='text-gray-600 mb-6'>
                Join our free beta today and start building campaigns faster
              </p>

              <a
                href='#'
                className='google-btn for-disp hidden md:inline-flex'
                onClick={(e) => {
                  e.preventDefault()
                  openPopup('register')
                }}
              >
                Click Here To See How It Works & Try For FREE
              </a>
              <a
                href='#'
                className='google-btn for-disp2 md:hidden'
                onClick={(e) => {
                  e.preventDefault()
                  openPopup('register')
                }}
              >
                Click Here To See How It Works <br /> & Try For FREE
              </a>

              <p className='free-note text-green-500 mt-4'>
                No credit card required • Free during beta
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className='bg-white p-6 rounded-xl shadow-sm mt-6 text-center text-gray-500 text-sm'>
          © 2025 QuickCampaigns.io | Currently in Free Beta | All rights
          reserved
        </footer>
      </div>

      {/* Popup Dialog */}
      {showPopup && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'
          aria-hidden={!showPopup}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closePopup()
            }
          }}
        >
          <div
            className='bg-white rounded-xl shadow-xl max-w-md w-full relative p-6'
            role='dialog'
            aria-modal='true'
          >
            <button
              className='close-btn-video'
              onClick={closePopup}
              aria-label='Close dialog'
            >
              &times;
            </button>

            {/* Tabs */}
            <div className='flex border-b border-gray-200 mb-6' role='tablist'>
              <button
                id='register-tab'
                className={`px-4 py-2 font-medium ${
                  activeTab === 'register'
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-gray-500'
                }`}
                role='tab'
                aria-selected={activeTab === 'register'}
                onClick={() => setActiveTab('register')}
              >
                Register
              </button>
              <button
                id='login-tab'
                className={`px-4 py-2 font-medium ${
                  activeTab === 'login'
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-gray-500'
                }`}
                role='tab'
                aria-selected={activeTab === 'login'}
                onClick={() => setActiveTab('login')}
              >
                Login
              </button>
            </div>

            {/* Register Panel */}
            <div
              id='register-panel'
              className={`panel ${
                activeTab === 'register' ? 'block' : 'hidden'
              }`}
              role='tabpanel'
              aria-labelledby='register-tab'
            >
              <h1 className='text-2xl font-bold mb-4'>Create an account</h1>
              <button className='social-btn'>
                <Image
                  src='/assets/images/google.svg'
                  alt='Google'
                  width={20}
                  height={20}
                />
                <span>Continue with Google</span>
              </button>
              <div className='separator'>
                <span>OR</span>
              </div>
              <p className='text-gray-600 mb-4'>
                Enter your email below to create your account
              </p>
              <form id='register-form' className='space-y-4'>
                <input
                  type='text'
                  name='fullName'
                  placeholder='Full Name'
                  className='w-full p-3 border border-gray-300 rounded-lg'
                  required
                />
                <input
                  type='email'
                  name='email'
                  placeholder='name@gmail.com'
                  className='w-full p-3 border border-gray-300 rounded-lg'
                  required
                />
                <input
                  type='password'
                  name='password'
                  placeholder='Password'
                  className='w-full p-3 border border-gray-300 rounded-lg'
                  required
                />
                <input
                  type='password'
                  name='confirmPassword'
                  placeholder='Confirm Password'
                  className='w-full p-3 border border-gray-300 rounded-lg'
                  required
                />
                <button
                  type='submit'
                  className='submit-btn w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors'
                >
                  Create Account
                </button>
              </form>
            </div>

            {/* Login Panel */}
            <div
              id='login-panel'
              className={`panel ${activeTab === 'login' ? 'block' : 'hidden'}`}
              role='tabpanel'
              aria-labelledby='login-tab'
            >
              <h1 className='text-2xl font-bold mb-4'>Welcome back</h1>
              <p className='text-gray-600 mb-4'>
                Enter your email to sign in to your account
              </p>
              <form id='login-form' className='space-y-4 mb-4'>
                <input
                  type='email'
                  name='email'
                  placeholder='name@example.com'
                  className='w-full p-3 border border-gray-300 rounded-lg'
                  required
                />
                <input
                  type='password'
                  name='password'
                  placeholder='Password'
                  className='w-full p-3 border border-gray-300 rounded-lg'
                  required
                />
                <button
                  type='submit'
                  className='submit-btn w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors'
                >
                  Login
                </button>
              </form>
              <button className='social-btn'>
                <Image
                  src='/assets/images/google.svg'
                  alt='Google'
                  width={20}
                  height={20}
                />
                <span>Continue with Google</span>
              </button>
              <div className='forgot text-center mt-4'>
                <a href='#' className='text-indigo-600 hover:underline'>
                  Forgot password?
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Popup */}
      {isVideoPlaying && (
        <div
          id='videoPopup'
          className='fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50'
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleVideoClose()
            }
          }}
        >
          <div className='video-main relative max-w-full w-full md:w-1/2 p-4'>
            <button
              className='close-btn-video'
              onClick={handleVideoClose}
              aria-label='Close video'
            >
              &times;
            </button>
            <video
              id='popupVideo'
              controls
              className='w-full rounded-lg'
              poster='/assets/images/testi-poster.jpg'
            >
              <source
                src='https://quickcampaignhomepage.s3.us-east-1.amazonaws.com/testimonial%20video%20(1).mp4'
                type='video/mp4'
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  )
}
