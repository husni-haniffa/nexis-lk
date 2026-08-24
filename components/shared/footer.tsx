import React from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-white text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400 border-t border-zinc-200 dark:border-zinc-800">
            <div className="container mx-auto px-4 py-12">
                {/* Main Content Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Brand Info */}
                    <div className="space-y-3">
                        <Link
                            href="/"
                            className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 hover:opacity-90 transition-opacity"
                        >
                            Nexis
                        </Link>
                        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            Professional AC sales, installation, repairs, and routine maintenance services for home and office.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-3">
                        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/#services" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Services</Link>
                            </li>
                            <li>
                                <Link href="/#contact" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Contact Us</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-3">
                        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Contact Info</h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="h-4 w-4 text-zinc-500 shrink-0 mt-0.5" />
                                <span>124 Company St, Suite 100</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 text-zinc-500 shrink-0" />
                                <a href="tel:14346" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                                    +1 (434) 600-0000
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="h-4 w-4 text-zinc-500 shrink-0" />
                                <a href="mailto:info@nexis.com" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                                    info@nexis.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Business Hours */}
                    <div className="space-y-3">
                        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Working Hours</h3>
                        <div className="flex items-start gap-2.5 text-sm">
                            <Clock className="h-4 w-4 text-zinc-500 shrink-0 mt-0.5" />
                            <div>
                                <p className="font-medium text-zinc-900 dark:text-zinc-200">Monday – Sunday</p>
                                <p className="text-zinc-500 dark:text-zinc-400">9:00 AM – 9:00 PM</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center text-xs text-zinc-500 dark:text-zinc-500 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p>© {new Date().getFullYear()} Nexis. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer