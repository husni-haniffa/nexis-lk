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
            className="border-b border-slate-100 bg-white py-16 text-slate-900 lg:py-24"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center sm:mb-16">
                    <Badge
                        variant="outline"
                        className="rounded-full border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-sm"
                    >
                        Our Expertise
                    </Badge>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Comprehensive AC Sales, Maintenance & Repair
                    </h2>
                    <p className="text-base text-slate-600">
                        From purchasing top-tier cooling brands to ongoing maintenance and swift repairs, we have you covered.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">

                    {/* Service 1: Retail & Wholesale */}
                    <Card className="border-slate-200 bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md">
                        <CardHeader className="space-y-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <ShoppingBag className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-xl font-bold text-slate-900">
                                Retail & Wholesale Sales
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm leading-relaxed text-slate-600">
                                We supply authorized high-efficiency air conditioning units for residential, commercial, and bulk wholesale requests.
                            </p>

                            <div>
                                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Featured Brands:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {brands.map((brand) => (
                                        <Badge
                                            key={brand}
                                            variant="outline"
                                            className="rounded-md border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-blue-100 hover:text-slate-950"
                                        >
                                            {brand}
                                        </Badge>
                                    ))}
                                    <Badge
                                        variant="outline"
                                        className="rounded-md border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-blue-100 hover:text-slate-950"
                                    >
                                        + More
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Service 2: Maintenance & Repair */}
                    <Card className="border-slate-200 bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md">
                        <CardHeader className="space-y-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <Wrench className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-xl font-bold text-slate-900">
                                Maintenance & Repair Services
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm leading-relaxed text-slate-600">
                                Full-service AC maintenance, system diagnostics, and precision repairs using authentic components for peak operating efficiency.
                            </p>

                            <ul className="space-y-2.5">
                                {serviceHighlights.map((highlight, index) => (
                                    <li key={index} className="flex items-center gap-2.5 text-sm text-slate-700">
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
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