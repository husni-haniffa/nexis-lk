'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '../ui/button'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => setIsOpen((prev) => !prev)

    return (
        <nav className="relative shadow bg-white dark:bg-zinc-950">
            <div className="container mx-auto px-4 h-16 flex justify-between items-center">
                {/* Brand Logo */}
                <Link href="/" className="text-xl font-bold tracking-tight">
                    Nexis
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6">
                    <Link
                        href="/#services"
                        className="text-sm font-medium transition-colors hover:text-primary"
                    >
                        Services
                    </Link>
                    <Button>
                        <Link href="/#contact">Contact</Link>
                    </Button>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    aria-label="Toggle Navigation Menu"
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Slide-down Menu */}
            {isOpen && (
                <div className="md:hidden border-t bg-white dark:bg-zinc-950 px-4 pt-4 pb-6 space-y-4">
                    <Link
                        href="/#services"
                        onClick={() => setIsOpen(false)}
                        className="block text-base font-medium transition-colors hover:text-primary py-2"
                    >
                        Services
                    </Link>
                    <Button className="w-full">
                        <Link href="/#contact" onClick={() => setIsOpen(false)}>
                            Contact
                        </Link>
                    </Button>
                </div>
            )}
        </nav>
    )
}

export default Navbar