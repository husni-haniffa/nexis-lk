import React from 'react'
import { ShoppingBag, Wrench, CheckCircle2 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const Services = () => {
    const brands = [
        'Puremind',
        'Samsung',
        'Hisense',
        'Midea',
        'LG',
        'TCL',
    ]

    const serviceHighlights = [
        'Genuine original replacement parts',
        'Certified technician installations',
        'Emergency & routine repairs',
        'Preventative maintenance plans',
    ]

    return (
        <section
            id="services"
            className="py-16 lg:py-24 bg-white text-black dark:bg-black dark:text-white border-b border-black/10 dark:border-white/10"
        >
            <div className="container mx-auto px-4">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
                    <Badge className="px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-black dark:border-white bg-transparent text-black dark:text-white rounded-full">
                        Our Expertise
                    </Badge>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black dark:text-white">
                        Comprehensive AC Sales, Maintenance & Repair
                    </h2>
                    <p className="text-base text-black/70 dark:text-white/70">
                        From purchasing top-tier cooling brands to ongoing maintenance and swift repairs, we have you covered.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

                    {/* Service 1: Retail & Wholesale */}
                    <Card className="bg-white dark:bg-black border-2 border-black dark:border-white shadow-none">
                        <CardHeader className="space-y-3">
                            <div className="w-12 h-12 rounded-lg border border-black dark:border-white bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <CardTitle className="text-xl font-bold text-black dark:text-white">
                                Retail & Wholesale Sales
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed">
                                We supply authorized high-efficiency air conditioning units for residential, commercial, and bulk wholesale requests.
                            </p>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white mb-2">
                                    Featured Brands:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {brands.map((brand) => (
                                        <Badge
                                            key={brand}
                                            className="text-xs font-medium border border-black dark:border-white bg-transparent text-black dark:text-white rounded-md"
                                        >
                                            {brand}
                                        </Badge>
                                    ))}
                                    <Badge className="text-xs font-medium border border-black dark:border-white bg-transparent text-black dark:text-white rounded-md">
                                        + More
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Service 2: Maintenance & Repair */}
                    <Card className="bg-white dark:bg-black border-2 border-black dark:border-white shadow-none">
                        <CardHeader className="space-y-3">
                            <div className="w-12 h-12 rounded-lg border border-black dark:border-white bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                                <Wrench className="w-6 h-6" />
                            </div>
                            <CardTitle className="text-xl font-bold text-black dark:text-white">
                                Maintenance & Repair Services
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed">
                                Full-service AC maintenance, system diagnostics, and precision repairs using authentic components for peak operating efficiency.
                            </p>

                            <ul className="space-y-2">
                                {serviceHighlights.map((highlight, index) => (
                                    <li key={index} className="flex items-center gap-2 text-sm text-black/80 dark:text-white/80">
                                        <CheckCircle2 className="w-4 h-4 text-black dark:text-white shrink-0" />
                                        <span>{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </section>
    )
}

export default Services