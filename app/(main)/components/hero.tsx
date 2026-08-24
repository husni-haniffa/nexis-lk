import React from 'react'
import Link from 'next/link'

import { ShieldCheck, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-white text-black dark:bg-black dark:text-white py-16 lg:py-24 border-b border-black/10 dark:border-white/10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Content Left Column */}
                    <div className="flex flex-col items-start space-y-6 text-left">
                        {/* Authorized Dealer Badge */}
                        <Badge
                            className="px-3 py-1 flex items-center gap-2 border border-black dark:border-white text-xs font-semibold uppercase tracking-wider bg-transparent text-black dark:text-white rounded-full"
                        >
                            <ShieldCheck className="w-4 h-4 text-black dark:text-white" />
                            <span>Authorized Puremind Dealer</span>
                        </Badge>

                        {/* Main Headline */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-black dark:text-white">
                            Your Complete AC Solution: Sales, Wholesale & Expert Repair
                        </h1>

                        {/* Subtext */}
                        <p className="text-base sm:text-lg text-black/70 dark:text-white/70 max-w-xl leading-relaxed">
                            We do it all. From retail purchases and bulk wholesale orders of top AC brands to certified installation, routine maintenance, and emergency repairs.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
                            <Button
                                size="lg"
                                className="gap-2 font-semibold bg-black text-white hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/90 border border-black dark:border-white"
                            >
                                <Link href="/#contact" className="flex items-center gap-2">
                                    Get a Free Quote
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button
                                size="lg"
                                className="border border-black text-black bg-transparent hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                            >
                                <Link href="/#services">
                                    Explore Services
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Product Image Right Column */}
                    <div className="relative flex justify-center items-center">
                        <div className="relative w-full max-w-md lg:max-w-none rounded-2xl overflow-hidden border-2 border-black dark:border-white bg-white dark:bg-black shadow-2xl">
                            <img
                                src="http://googleusercontent.com/image_collection/image_retrieval/170575336047734207_0"
                                alt="Modern Puremind Air Conditioner Unit"
                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero