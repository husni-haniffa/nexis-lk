'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '../ui/button'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => setIsOpen((prev) => !prev)

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md transition-all">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Brand Logo */}
                <Link
                    href="/"
                    className="text-2xl font-black tracking-tight text-blue-600 transition-opacity hover:opacity-90"
                >
                    Nexis
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-6 md:flex">
                    <Link
                        href="/#services"
                        className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-100 hover:text-slate-950"
                    >
                        Services
                    </Link>

                    <Button  className="bg-blue-600 font-medium hover:bg-blue-700 shadow-sm shadow-blue-500/20">
                        <Link href="/#contact">Contact Us</Link>
                    </Button>
                </nav>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={toggleMenu}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors md:hidden"
                    aria-label="Toggle Navigation Menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="border-b border-slate-100 bg-white px-4 pt-2 pb-6 shadow-xl md:hidden">
                    <div className="flex flex-col space-y-3">
                        <Link
                            href="/#services"
                            onClick={() => setIsOpen(false)}
                            className="rounded-md px-3 py-2 text-base font-medium text-slate-700 transition-colors hover:bg-blue-100 hover:text-slate-950"
                        >
                            Services
                        </Link>

                        <Button  className="w-full bg-blue-600 font-medium hover:bg-blue-700 shadow-sm">
                            <Link href="/#contact" onClick={() => setIsOpen(false)}>
                                Contact Us
                            </Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar