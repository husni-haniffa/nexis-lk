import React from 'react'
import Link from 'next/link'
import { CheckCircle2, ArrowRight, Shield, Zap } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const Products = () => {
    const productList = [
        {
            id: 'split-ac',
            name: 'Wall-Mounted Split AC',
            image:
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGmDNL7felNusGkEDlFyp0ALZ9BqmB5wv6qTdX6aCDFls2WfO60dsIS28&s=10',
            description:
                'Efficient and sleek, our split-type air conditioners offer powerful cooling for any space. Perfect for homes and offices, these units provide quiet operation and energy-saving features to keep you comfortable year-round.',
            badge: 'Best Seller',
            features: ['Ultra-Quiet Operation', 'Inverter Energy Saving', 'Rapid Cooling'],
        },
        {
            id: 'ceiling-split-ac',
            name: 'Ceiling-Mounted Cassette AC',
            image:
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjRC0FqkDUCuX5VSQg4pZXVXHbPWBX-D3X1Mp1TRsaXTMwdZYtTPNKV2qF&s=10',
            description:
                'Designed for discreet cooling, this unit blends seamlessly into your space, delivering powerful, even airflow while maximizing floor and wall space for commercial or larger living areas.',
            badge: 'Commercial Grade',
            features: ['360° Airflow Distribution', 'Space-Saving Design', 'High Capacity'],
        },
    ]

    return (
        <section id="products" className="border-b border-slate-100 bg-slate-50 py-16 text-slate-900 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center sm:mb-16">
                    <Badge
                        variant="outline"
                        className="rounded-full border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-sm"
                    >
                        Our Catalog
                    </Badge>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Featured Air Conditioning Systems
                    </h2>
                    <p className="text-base text-slate-600">
                        Explore our range of high-performance units available for direct retail purchase or bulk wholesale supply.
                    </p>
                </div>

                {/* Products Grid */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
                    {productList.map((product) => (
                        <Card
                            key={product.id}
                            className="flex flex-col justify-between overflow-hidden border-slate-200 bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
                        >
                            <div>
                                {/* Product Image Container */}
                                <div className="relative h-64 w-full overflow-hidden bg-white p-6">
                                    <Badge className="absolute top-4 left-4 z-10 bg-blue-600 font-medium text-white shadow-sm">
                                        {product.badge}
                                    </Badge>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                                    />
                                </div>

                                {/* Card Content */}
                                <CardHeader className="pt-4">
                                    <CardTitle className="text-xl font-bold text-slate-900">
                                        {product.name}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm leading-relaxed text-slate-600">
                                        {product.description}
                                    </p>

                                    {/* Highlights List */}
                                    <ul className="space-y-2 pt-2 border-t border-slate-100">
                                        {product.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                                                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </div>

                            <CardFooter className="pt-2 pb-6">
                                <Button
                                    
                                    className="w-full bg-blue-600 font-medium text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700"
                                >
                                    <Link href="/#contact" className="inline-flex items-center justify-center gap-2">
                                        Inquire for Pricing
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {/* Bottom Banner ("and we have many more") */}
                <div className="mx-auto mt-12 max-w-5xl rounded-2xl border border-blue-100 bg-blue-50/60 p-6 text-center shadow-sm sm:p-8">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row text-left">
                        <div className="space-y-1">
                            <h3 className="text-lg font-bold text-slate-900">Looking for other models or custom solutions?</h3>
                            <p className="text-sm text-slate-600">
                                We carry standing tower units, portable ACs, multi-split systems, and industrial chillers.
                            </p>
                        </div>
                        <Button
                            
                            variant="outline"
                            className="shrink-0 border-slate-200 bg-white font-medium text-slate-700 shadow-sm hover:bg-blue-100 hover:text-slate-950"
                        >
                            <Link href="/#contact">View Full Catalog</Link>
                        </Button>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Products