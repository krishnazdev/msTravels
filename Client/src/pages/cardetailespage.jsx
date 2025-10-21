import React, { useState } from 'react';
import { 
  Star, 
  IndianRupee, 
  Users, 
  MapPin, 
  Calendar, 
  Fuel, 
  Settings, 
  ArrowLeft,
  Shield,
  CheckCircle,
  Car,
  Zap,
  Search,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CarDetailPage = () => {
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Demo car data
  const car = {
    id: 1,
    name: "Toyota Fortuner",
    type: "Premium SUV",
    price: 4500,
    rating: 4.8,
    reviewCount: 127,
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=600&fit=crop"
    ],
    features: [
      { icon: Users, label: "7 Seater", value: "7 Persons" },
      { icon: Fuel, label: "Fuel Type", value: "Diesel" },
      { icon: Settings, label: "Transmission", value: "Automatic" },
      { icon: MapPin, label: "Pickup", value: "Anywhere in City" },
      { icon: Calendar, label: "Model", value: "2023" },
      { icon: Zap, label: "AC", value: "Climate Control" }
    ],
    description: "The Toyota Fortuner is a premium SUV that combines rugged capability with luxurious comfort. Perfect for family trips and adventurous journeys, this vehicle offers spacious interiors, advanced safety features, and powerful performance on all terrains.",
    highlights: [
      "Premium leather interiors",
      "Advanced safety features",
      "Sunroof with panoramic view",
      "GPS navigation system",
      "Bluetooth connectivity",
      "Rear parking camera"
    ]
  };

  // All cars for search functionality
  const allCars = [
    {
      id: 1,
      name: "Toyota Fortuner",
      type: "Premium SUV",
      price: 4500,
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop",
      rating: 4.8
    },
    {
      id: 2,
      name: "Mercedes-Benz E-Class",
      type: "Luxury Sedan",
      price: 7500,
      image: "https://images.unsplash.com/photo-1563720223485-7440a966a3d5?w=400&h=300&fit=crop",
      rating: 4.9
    },
    {
      id: 3,
      name: "Hyundai Creta",
      type: "Compact SUV",
      price: 3200,
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
      rating: 4.6
    },
    {
      id: 4,
      name: "Honda City",
      type: "Sedan",
      price: 2800,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop",
      rating: 4.5
    },
    {
      id: 5,
      name: "BMW X5",
      type: "Premium SUV",
      price: 8500,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      rating: 4.9
    },
    {
      id: 6,
      name: "Maruti Swift",
      type: "Hatchback",
      price: 1800,
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&h=300&fit=crop",
      rating: 4.4
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      rating: 5,
      comment: "Amazing experience with Toyota Fortuner! Very comfortable for our family trip to Goa. The car was in perfect condition.",
      date: "2 weeks ago",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 4,
      comment: "Great service and well-maintained vehicle. The pickup and drop-off was seamless. Will definitely rent again!",
      date: "1 month ago",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Amit Patel",
      rating: 5,
      comment: "Perfect car for our mountain trip. Handled rough roads beautifully and the fuel efficiency was impressive.",
      date: "3 weeks ago",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=100&h=100&fit=crop&crop=face"
    }
  ];

  // Recommended cars
  const recommendedCars = [
    {
      id: 2,
      name: "Mercedes-Benz E-Class",
      type: "Luxury Sedan",
      price: 7500,
      image: "https://images.unsplash.com/photo-1563720223485-7440a966a3d5?w=400&h=300&fit=crop",
      rating: 4.9
    },
    {
      id: 3,
      name: "Hyundai Creta",
      type: "Compact SUV",
      price: 3200,
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
      rating: 4.6
    },
    {
      id: 4,
      name: "BMW X5",
      type: "Premium SUV",
      price: 8500,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      rating: 4.9
    }
  ];

  // WhatsApp integration
  const handleWhatsAppBooking = () => {
    const phoneNumber = "+917385720313";
    const message = `Hello! I want to book the ${car.name} (${car.type}) for my tour.\n\nCar Details:\n- Price: ₹${car.price}/day\n- Seating: 7 Persons\n- Fuel: Diesel\n- Transmission: Automatic\n- Model: 2023\n\nPlease let me know about availability and booking process.`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Search functionality
  const filteredCars = allCars.filter(car => 
    car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(e.target.value.length > 0);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (filteredCars.length > 0) {
      navigate(`/car/${filteredCars[0].id}`);
      setShowSearchResults(false);
      setSearchQuery('');
    }
  };

  const handleCarSelect = (carId) => {
    navigate(`/car/${carId}`);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-gray-400 hover:text-green-500 transition duration-300"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            
            {/* Search Bar */}
            <div className="relative w-1/3">
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search cars by name or type..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 pl-10 pr-10 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition duration-300"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition duration-300"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>

              {/* Search Results Dropdown */}
              {showSearchResults && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  {filteredCars.length > 0 ? (
                    filteredCars.map((car) => (
                      <button
                        key={car.id}
                        onClick={() => handleCarSelect(car.id)}
                        className="w-full px-4 py-3 text-left hover:bg-gray-700 transition duration-200 border-b border-gray-700 last:border-b-0"
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-12 h-8 object-cover rounded"
                          />
                          <div className="flex-1">
                            <div className="font-semibold text-white">{car.name}</div>
                            <div className="text-sm text-gray-400">{car.type}</div>
                          </div>
                          <div className="text-green-500 font-semibold">
                            ₹{car.price}/day
                          </div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-gray-400 text-center">
                      No cars found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Car className="h-6 w-6 text-green-500" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Main Image */}
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-2xl overflow-hidden">
              <img
                src={car.images[activeImage]}
                alt={car.name}
                className="w-full h-96 object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {car.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`bg-gray-800 rounded-xl overflow-hidden border-2 ${
                    activeImage === index ? 'border-green-500' : 'border-gray-700'
                  } transition duration-300`}
                >
                  <img
                    src={image}
                    alt={`${car.name} view ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Car Details and Booking */}
          <div className="space-y-6">
            {/* Car Title and Rating */}
            <div>
              <h1 className="text-4xl font-bold mb-2">{car.name}</h1>
              <p className="text-xl text-gray-400 mb-4">{car.type}</p>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(car.rating)}
                  <span className="text-gray-400 ml-2">
                    {car.rating} ({car.reviewCount} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center text-3xl font-bold text-green-500">
                    <IndianRupee className="h-7 w-7" />
                    <span>{car.price.toLocaleString()}</span>
                  </div>
                  <p className="text-gray-400">per day (excluding taxes & fees)</p>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-green-500">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-semibold">Available Now</span>
                  </div>
                  <p className="text-gray-400 text-sm">Instant confirmation</p>
                </div>
              </div>

              {/* Book Now Button with WhatsApp */}
              <button 
                onClick={handleWhatsAppBooking}
                className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-4 rounded-xl text-lg transition duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Book Now - Reserve This Car</span>
              </button>
              <p className="text-gray-400 text-sm text-center mt-2">
                You'll be redirected to WhatsApp for booking confirmation
              </p>
            </div>

            {/* Features Grid */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">Car Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {car.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <feature.icon className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="text-sm text-gray-400">{feature.label}</div>
                      <div className="font-semibold">{feature.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Features */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-6 w-6 text-green-500" />
                <h3 className="text-xl font-bold">Safety & Sanitization</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Regularly sanitized</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>24/7 Roadside assistance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Insurance included</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>GPS tracking</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Details */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Description */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h2 className="text-2xl font-bold mb-4">Description</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">{car.description}</p>
              
              <h3 className="text-xl font-bold mb-4 text-green-500">Key Highlights</h3>
              <div className="grid grid-cols-1 gap-2">
                {car.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              <div className="space-y-6">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="border-b border-gray-700 pb-6 last:border-0 last:pb-0">
                    <div className="flex items-start space-x-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <span className="text-gray-400 text-sm">{testimonial.date}</span>
                        </div>
                        <div className="flex items-center space-x-1 mb-3">
                          {renderStars(testimonial.rating)}
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {testimonial.comment}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recommended Cars */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">You Might Also Like</h2>
            <button 
              onClick={() => navigate('/cars')}
              className="text-green-500 hover:text-green-400 transition duration-300"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedCars.map((recommendedCar) => (
              <div
                key={recommendedCar.id}
                className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-green-500 transition duration-300 transform hover:scale-105"
              >
                <img
                  src={recommendedCar.image}
                  alt={recommendedCar.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold">{recommendedCar.name}</h3>
                      <p className="text-gray-400">{recommendedCar.type}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-semibold">{recommendedCar.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-green-500 font-bold text-lg">
                      <IndianRupee className="h-5 w-5" />
                      <span>{recommendedCar.price.toLocaleString()}/day</span>
                    </div>
                    <button 
                      onClick={() => navigate(`/car/${recommendedCar.id}`)}
                      className="bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-lg text-sm font-semibold transition duration-300"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CarDetailPage;