import React from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="border-t border-slate-100 bg-white text-slate-600">
            <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
                {/* Main Content Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand Info */}
                    <div className="flex flex-col gap-2">
                        <Link
                            href="/"
                            className="text-2xl font-black tracking-tight text-blue-600 transition-opacity hover:opacity-90"
                        >
                            Nexis
                        </Link>
                        <p className="text-sm leading-relaxed text-slate-500">
                            Professional AC sales, installation, repairs, and routine maintenance services for home and office.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                            Quick Links
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/#services"
                                    className="rounded-md transition-colors hover:bg-blue-100 hover:text-slate-950 px-2 py-1 -ml-2 inline-block font-medium"
                                >
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#contact"
                                    className="rounded-md transition-colors hover:bg-blue-100 hover:text-slate-950 px-2 py-1 -ml-2 inline-block font-medium"
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                            Contact Info
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                                <span className="text-slate-600">124 Company St, Suite 100</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                                <a
                                    href="tel:+14346000000"
                                    className="text-slate-600 transition-colors hover:text-blue-600"
                                >
                                    +1 (434) 600-0000
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                                <a
                                    href="mailto:info@nexis.com"
                                    className="text-slate-600 transition-colors hover:text-blue-600"
                                >
                                    info@nexis.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Business Hours */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                            Working Hours
                        </h3>
                        <div className="flex items-start gap-2.5 text-sm">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                            <div>
                                <p className="font-medium text-slate-900">Monday – Sunday</p>
                                <p className="text-slate-500">9:00 AM – 9:00 PM</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
                    <p>© {new Date().getFullYear()} Nexis. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="transition-colors hover:text-slate-900">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="transition-colors hover:text-slate-900">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer