'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function SimpleCasinoLanding() {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/10 via-transparent to-transparent"></div>
      
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-500 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.5 + 0.2
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <div className="inline-block relative">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold text-2xl shadow-lg shadow-yellow-500/50">
                99
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-white mb-2 tracking-wider">
            ENAK<span className="text-yellow-500">991</span>
          </h1>
          
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            Premium Gaming Experience
          </p>
        </div>

        {/* Welcome Message */}
        <div className="text-center mb-8">
          <div className="inline-block border-l-2 border-yellow-500 pl-4">
            <p className="text-yellow-500 text-sm uppercase tracking-wider animate-pulse">
              Selamat Datang di ENAK991
            </p>
          </div>
        </div>

        {/* Banner Image */}
        <div className="mb-8 relative">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 to-red-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-black rounded-lg p-1">
              <img 
                src="https://keren.sgp1.cdn.digitaloceanspaces.com/img/wa991.jpg"
                alt="ENAK991 Banner"
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-lg"
                onLoad={() => setIsLoaded(true)}
              />
            </div>
          </div>
        </div>

        {/* 3 CTA Buttons */}
        <div className="w-full max-w-sm space-y-3 mb-8">
          <Button 
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold py-4 text-lg uppercase tracking-wider transform hover:scale-105 transition-all duration-200 shadow-lg"
            onClick={() => window.open('https://www.alexis17m.blog/register?code=CIS3KTX8', '_blank')}
          >
            Daftar Sekarang
          </Button>
          
          <Button 
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-4 text-lg uppercase tracking-wider transform hover:scale-105 transition-all duration-200 shadow-lg"
            onClick={() => window.open('https://www.alexis17m.blog/register?code=CIS3KTX8', '_blank')}
          >
            Login
          </Button>
          
          <Button 
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold py-4 text-lg uppercase tracking-wider transform hover:scale-105 transition-all duration-200 shadow-lg"
            onClick={() => window.open('https://www.alexis17m.blog/register?code=CIS3KTX8', '_blank')}
          >
            Link Alternatif
          </Button>
        </div>

        {/* Features */}
        <div className="flex space-x-8 mb-8">
          <div className="text-center">
            <div className="text-yellow-500 text-2xl mb-1">⚡</div>
            <div className="text-gray-400 text-xs uppercase tracking-wider">Cepat</div>
          </div>
          <div className="text-center">
            <div className="text-yellow-500 text-2xl mb-1">🔒</div>
            <div className="text-gray-400 text-xs uppercase tracking-wider">Aman</div>
          </div>
          <div className="text-center">
            <div className="text-yellow-500 text-2xl mb-1">⭐</div>
            <div className="text-gray-400 text-xs uppercase tracking-wider">Terpercaya</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4"></div>
          <p className="text-gray-500 text-xs">
            © 2025 • ENAK991 • All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  )
}