import React from 'react'
import Link from 'next/link'
import { ShieldCheck, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-slate-50 py-16 text-slate-900 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                    {/* Content Left Column */}
                    <div className="flex flex-col items-start space-y-6 text-left">
                        {/* Authorized Dealer Badge */}
                        <Badge
                            variant="outline"
                            className="flex items-center gap-2 rounded-full border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-sm"
                        >
                            <ShieldCheck className="h-4 w-4 text-blue-600" />
                            <span>Authorized Puremind Dealer</span>
                        </Badge>

                        {/* Main Headline */}
                        <h1 className="text-4xl font-black tracking-tight leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                            Your Complete AC Solution: Sales, Wholesale & Expert Repair
                        </h1>

                        {/* Subtext */}
                        <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                            We do it all. From retail purchases and bulk wholesale orders of top AC brands to certified installation, routine maintenance, and emergency repairs.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex w-full flex-col gap-4 pt-2 sm:w-auto sm:flex-row sm:items-center">
                            <Button
                                
                                size="lg"
                                className="bg-blue-600 font-medium text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700"
                            >
                                <Link href="/#contact" className="inline-flex items-center justify-center gap-2">
                                    Get a Free Quote
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>

                            <Button
                                
                                size="lg"
                                variant="outline"
                                className="border-slate-200 bg-white font-medium text-slate-700 shadow-sm transition-colors hover:bg-blue-100 hover:text-slate-950"
                            >
                                <Link href="/#services" className="inline-flex items-center justify-center">
                                    Explore Services
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Product Image Right Column */}
                    <div className="relative flex items-center justify-center">
                        {/* Soft background glow backdrop */}
                        <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

                        <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl lg:max-w-none">
                            <img
                                src="https://5.imimg.com/data5/SELLER/Default/2024/8/442729032/YA/MZ/ZY/226796419/puremind-famous-brand-supplier-r410a-12kw-1-5-hp-split-air-conditioner-cooling-heating-1000x1000.jpeg"
                                alt="Modern Puremind Air Conditioner Unit"
                                className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero