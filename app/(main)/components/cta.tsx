import React from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CTA = () => {
    return (
        <section id="contact" className="bg-slate-50 py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-8 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">

                    {/* Main Title & Subtitle */}
                    <div className="space-y-3">
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Need a Custom Quotation or Have Questions?
                        </h2>
                        <p className="mx-auto max-w-xl text-base text-slate-600">
                            Get in touch with our expert team today for retail purchases, wholesale orders, or emergency repair scheduling.
                        </p>
                    </div>

                    {/* Contact Details Grid */}
                    <div className="grid grid-cols-1 gap-6 border-t border-slate-100 pt-8 md:grid-cols-3">

                        {/* Address */}
                        <div className="flex flex-col items-center space-y-2 rounded-xl p-4 transition-colors hover:bg-slate-50">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Visit Us
                            </span>
                            <p className="text-sm font-medium text-slate-900">124 Company St, Suite 100</p>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col items-center space-y-2 rounded-xl p-4 transition-colors hover:bg-slate-50">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                <Phone className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Call Us
                            </span>
                            <a
                                href="tel:+14346000000"
                                className="text-sm font-medium text-slate-900 transition-colors hover:text-blue-600"
                            >
                                +1 (434) 600-0000
                            </a>
                        </div>

                        {/* Email */}
                        <div className="flex flex-col items-center space-y-2 rounded-xl p-4 transition-colors hover:bg-slate-50">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                <Mail className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Email Us
                            </span>
                            <a
                                href="mailto:info@nexis.com"
                                className="text-sm font-medium text-slate-900 transition-colors hover:text-blue-600"
                            >
                                info@nexis.com
                            </a>
                        </div>

                    </div>

                    {/* Action Button */}
                    <div className="pt-2">
                        <Button
                            
                            size="lg"
                            className="bg-blue-600 px-8 font-medium text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700"
                        >
                            <Link href="mailto:info@nexis.com" className="inline-flex items-center gap-2">
                                Request a Quote Now
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CTA