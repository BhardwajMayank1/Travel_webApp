import React from 'react'
import Crads from '../ui/Crads'
import Deal from '../ui/Deal'
import Testimonial from '../ui/Testimonial'


import { ShieldUser, CircleDollarSign, HeartPlus, Handshake } from 'lucide-react'

const Home = () => {
    const vacation = [
        {
            pic: "https://images.unsplash.com/photo-1607849934091-c30bc2ffdee0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "$2,499",
            rating: 4.9,
            place: "Maldives Paradise",
            des: "Experience luxury overwater villas and pristine beaches",
            day: "7 days",
        },
        {
            pic: "https://plus.unsplash.com/premium_photo-1661962521929-200ea120ee7e?q=80&w=977&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "$3,299",
            rating: 4.8,
            place: "Swiss Alps Adventure",
            des: "Explore breathtaking mountain landscapes and alpine villages",
            day: "10 days",
        },
        {
            pic: "https://images.unsplash.com/photo-1740408171871-721bb2d2458b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "$2,899",
            rating: 4.7,
            place: "Historic European Tour",
            des: "Discover ancient architecture and cultural treasures",
            day: "12 days",
        },
        {
            pic: "https://plus.unsplash.com/premium_photo-1707028781390-93bd5c1372c3?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "$1,899",
            rating: 4.7,
            place: "Tropical Island Escape",
            des: "Relax in paradise with crystal-clear waters and lush nature",
            day: "8 days",
        }
    ]

    const deals = [{
        logo: '20% off',
        head: 'Early Bird Access',
        des: 'Book 3 months in advance and save big on your dream vacation',
        date: 'Valid until: March 31, 2025',
    }, {
        logo: '20% off',
        head: 'Group Travel Deals',
        des: 'Travel with 6+ people and enjoy exclusive group discounts',
        date: 'Valid until: December 31, 2025',
    }, {
        logo: '20% off',
        head: 'Last Minute Getaway',
        des: 'Spontaneous travel? Get amazing deals on select destinations',
        date: 'Valid until: Limited Time',
    }]

    const testimonials = [{
        rating: "⭐️⭐️⭐️⭐️⭐️",
        desc: '"Wanderlust Travels made our honeymoon unforgettable! Every detail was perfectly planned, and the destinations exceeded our expectations."',
        user: 'pic',
        name: 'Sarah Johnson',
        state: 'New York, USA'
    }, {
        rating: "⭐️⭐️⭐️⭐️⭐️",
        desc: '"Best travel experience ever! The team was incredibly professional and responsive. Our Swiss Alps adventure was absolutely magical."',
        user: 'pic',
        name: 'Michael Chen',
        state: 'Toronto, Canada'
    }, {
        rating: "⭐️⭐️⭐️⭐️⭐️",
        desc: "I've traveled with many agencies, but Wanderlust stands out. Their attention to detail and customer service is unmatched.",
        user: 'pic',
        name: 'Emma Williams',
        state: 'London, UK'
    }]

    return (
        <div className="w-full overflow-x-hidden">
            {/* Hero Section */}
            <div className='relative w-full'>
                <img 
                    className="w-full h-96 md:h-150 lg:h-150 object-cover object-center" 
                    src="https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="vacation pic" 
                />

                {/* Overlay Content */}
                <div className='absolute inset-0 bg-black/30 flex flex-col items-center justify-center px-4 text-center'>
                    <h1 className='text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6'>
                        Explore The World,<br /> Create Memories
                    </h1>

                    <h3 className='text-white text-sm md:text-xl lg:text-2xl font-medium mb-2 max-w-3xl'>
                        Discover extraordinary destinations and unforgettable experiences with our expertly crafted travel packages
                    </h3>

                    {/* Search Bar - Responsive */}
                    <div className='w-full max-w-4xl bg-amber-50 rounded-2xl p-3 md:p-4 mt-6 md:mt-8'>
                        <div className='grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4'>
                            <input 
                                className='bg-white h-12 p-4 rounded-lg w-full'
                                type="text" 
                                placeholder='Where to?'
                            />
                            <input 
                                className='bg-white h-12 p-4 rounded-lg w-full'
                                type="date" 
                            />
                            <input 
                                className='bg-white h-12 p-4 rounded-lg w-full'
                                type="number" 
                                placeholder='Travellers'
                            />
                            <button 
                                className='bg-green-400 hover:bg-green-500 h-12 px-4 rounded-lg text-white font-semibold transition-colors w-full'
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-8 lg:px-16 mt-12 md:mt-20 max-w-7xl mx-auto'>
                <div className='rounded-2xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center text-center transition-shadow'>
                    <ShieldUser size={60} strokeWidth={1.5} className='mb-4' />
                    <h3 className='font-medium text-xl'>Secure Booking</h3>
                </div>

                <div className='rounded-2xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center text-center transition-shadow'>
                    <CircleDollarSign size={60} strokeWidth={1.5} className='mb-4' />
                    <h3 className='font-medium text-xl'>Best Price Guarantee</h3>
                </div>

                <div className='rounded-2xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center text-center transition-shadow'>
                    <HeartPlus size={60} strokeWidth={1.5} className='mb-4' />
                    <h3 className='font-medium text-xl'>24/7 Support</h3>
                </div>

                <div className='rounded-2xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center text-center transition-shadow'>
                    <Handshake size={60} strokeWidth={1.5} className='mb-4' />
                    <h3 className='font-medium text-xl'>Exclusive Deals</h3>
                </div>
            </div>

            {/* Explore Section */}
            <div className='flex flex-col items-center justify-center mt-16 md:mt-24 px-4 text-center'>
                <h1 className='text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900'>
                    Explore Amazing Places
                </h1>
                <p className='text-base md:text-xl font-medium text-gray-600 mt-3 md:mt-5 max-w-3xl'>
                    From tropical paradises to mountain adventures, discover our handpicked destinations
                </p>
            </div>

            {/* Vacation Cards Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 md:px-8 lg:px-16 mt-10 max-w-7xl mx-auto'>
                {vacation.map((elem, idx) => (
                    <Crads 
                        key={idx}
                        img={elem.pic}
                        rating={elem.rating}
                        place={elem.place}
                        price={elem.price}
                        des={elem.des}
                        day={elem.day}
                    />
                ))}
            </div>

            {/* Deals Section */}
            <div id='Deals' className='mt-16 md:mt-32 px-4'>
                <div className='flex flex-col items-center text-center gap-2'>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold'>
                        Special Deals Just For You ❤️
                    </h1>
                    <h3 className='text-base md:text-xl font-normal text-gray-500 max-w-3xl'>
                        Don't miss out on these exclusive offers and save on your next adventure
                    </h3>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8 mt-10 max-w-6xl mx-auto'>
                    {deals.map((elem, idx) => (
                        <Deal 
                            key={idx}
                            logo={elem.logo}
                            head={elem.head}
                            des={elem.des}
                            date={elem.date}
                        />
                    ))}
                </div>
            </div>

            {/* Testimonials Section */}
            <div id='testimonials' className='mt-16 md:mt-24 px-4'>
                <div className='flex flex-col justify-center items-center text-center'>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold'>
                        What Our Travellers Say...
                    </h1>
                    <h3 className='mt-3 text-base md:text-xl lg:text-2xl text-gray-500 max-w-4xl'>
                        Real stories from real travelers who experienced the journey of a lifetime
                    </h3>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8 mt-10 max-w-6xl mx-auto'>
                    {testimonials.map((elem, idx) => (
                        <Testimonial
                            key={idx}
                            rating={elem.rating}
                            desc={elem.desc}
                            user={elem.user}
                            name={elem.name}
                            state={elem.state}
                        />
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className='flex flex-col items-center bg-blue-500 mt-16 md:mt-20 py-12 md:py-20 px-4 text-center'>
                <h1 className='text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4'>
                    Ready to Start Your Adventure?
                </h1>
                <h3 className='text-base md:text-xl font-light text-white max-w-3xl mb-8'>
                    Join thousands of happy travelers and book your dream vacation today
                </h3>

                <div className='flex flex-col sm:flex-row gap-4 sm:gap-8'>
                    <button className='bg-white text-blue-500 px-6 py-3 rounded-2xl hover:shadow-lg transition-shadow font-medium'>
                        Explore Destinations
                    </button>
                    <button className='bg-white text-blue-500 px-6 py-3 rounded-2xl hover:shadow-lg transition-shadow font-medium'>
                        Contact Us
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home