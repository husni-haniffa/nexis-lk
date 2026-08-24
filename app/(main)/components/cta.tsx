import React from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CTA = () => {
    return (
        <section
            id="contact"
            className="py-16 lg:py-24 bg-black text-white dark:bg-white dark:text-black border-b border-black/10 dark:border-white/10"
        >
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto border-2 border-white dark:border-black p-8 sm:p-12 rounded-2xl bg-black dark:bg-white text-center space-y-8">

                    {/* Main Title & Subtitle */}
                    <div className="space-y-3">
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white dark:text-black">
                            Need a Custom Quotation or Have Questions?
                        </h2>
                        <p className="text-base text-white/70 dark:text-black/70 max-w-xl mx-auto">
                            Get in touch with our expert team today for retail purchases, wholesale orders, or emergency repair scheduling.
                        </p>
                    </div>

                    {/* Contact Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/20 dark:border-black/20">

                        {/* Address */}
                        <div className="flex flex-col items-center space-y-2 p-4">
                            <div className="w-10 h-10 rounded-full border border-white dark:border-black flex items-center justify-center">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <span className="text-xs uppercase tracking-wider font-semibold text-white/60 dark:text-black/60">
                                Visit Us
                            </span>
                            <p className="text-sm font-medium">124 Main Street, Suite 100</p>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col items-center space-y-2 p-4">
                            <div className="w-10 h-10 rounded-full border border-white dark:border-black flex items-center justify-center">
                                <Phone className="w-5 h-5" />
                            </div>
                            <span className="text-xs uppercase tracking-wider font-semibold text-white/60 dark:text-black/60">
                                Call Us
                            </span>
                            <a
                                href="tel:123456789"
                                className="text-sm font-medium hover:underline transition-all"
                            >
                                +1 (123) 456-789
                            </a>
                        </div>

                        {/* Email */}
                        <div className="flex flex-col items-center space-y-2 p-4">
                            <div className="w-10 h-10 rounded-full border border-white dark:border-black flex items-center justify-center">
                                <Mail className="w-5 h-5" />
                            </div>
                            <span className="text-xs uppercase tracking-wider font-semibold text-white/60 dark:text-black/60">
                                Email Us
                            </span>
                            <a
                                href="mailto:support@nexis.com"
                                className="text-sm font-medium hover:underline transition-all"
                            >
                                support@nexis.com
                            </a>
                        </div>

                    </div>

                    {/* Action Button */}
                    <div className="pt-4">
                        <Button
                            size="lg"
                            className="bg-white text-black hover:bg-white/90 dark:bg-black dark:text-white dark:hover:bg-black/90 font-semibold border border-white dark:border-black px-8"
                        >
                            <Link href="mailto:support@nexis.com" className="flex items-center gap-2">
                                Request a Quote Now
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CTA