import React, { useState } from 'react';
import { 
  Car, 
  Shield, 
  IndianRupee, 
  Star, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram,
  Heart,
  ChevronRight,
  CheckCircle,
  Award,
  Zap,
  Menu,
  X,
  Home,
  Search
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const CarRentalWebsite = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Demo data
  const badges = [
    { icon: Shield, text: "100% Safe & Secure" },
    { icon: Award, text: "Award Winning Service" },
    { icon: Users, text: "24/7 Customer Support" },
    { icon: CheckCircle, text: "Verified Vehicles" },
    { icon: Zap, text: "Instant Booking" },
    { icon: Heart, text: "Trusted by 10K+ Customers" }
  ];

  const cars = [
    {
      id: 1,
      name: "Toyota Fortuner",
      type: "SUV",
      price: 4500,
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop",
      features: ["7 Seater", "Diesel", "Auto"],
      rating: 4.8
    },
    {
      id: 2,
      name: "Mercedes-Benz E-Class",
      type: "Luxury Sedan",
      price: 7500,
      image: "https://images.unsplash.com/photo-1563720223485-7440a966a3d5?w=400&h=300&fit=crop",
      features: ["5 Seater", "Petrol", "Auto"],
      rating: 4.9
    },
    {
      id: 3,
      name: "Hyundai Creta",
      type: "Compact SUV",
      price: 3200,
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
      features: ["5 Seater", "Petrol", "Manual"],
      rating: 4.6
    },
    {
      id: 4,
      name: "Honda City",
      type: "Sedan",
      price: 2800,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop",
      features: ["5 Seater", "Petrol", "Auto"],
      rating: 4.5
    },
    {
      id: 5,
      name: "BMW X5",
      type: "Premium SUV",
      price: 8500,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      features: ["5 Seater", "Diesel", "Auto"],
      rating: 4.9
    },
    {
      id: 6,
      name: "Maruti Swift",
      type: "Hatchback",
      price: 1800,
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&h=300&fit=crop",
      features: ["5 Seater", "Petrol", "Manual"],
      rating: 4.4
    }
  ];

  const stats = [
    { number: "10K+", label: "Happy Customers" },
    { number: "500+", label: "Vehicles" },
    { number: "50+", label: "Cities" },
    { number: "24/7", label: "Support" }
  ];

  // WhatsApp integration
  const handleWhatsAppBooking = (car) => {
    const phoneNumber = "+917385720313";
    const message = `Hello! I want to book the ${car.name} (${car.type}) for my tour.\n\nCar Details:\n- Price: ₹${car.price}/day\n- Features: ${car.features.join(', ')}\n- Rating: ${car.rating}/5\n\nPlease let me know about availability and booking process.`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleViewDetails = (carId) => {
    navigate(`/car/${carId}`);
  };

  // Search functionality
  const filteredCars = cars.filter(car => 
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

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header with Navigation */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-gray-400 hover:text-green-500 transition duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-green-500" />
            </Link>

            {/* Search Bar */}
            <div className="relative w-1/3 hidden lg:block">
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

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link to="/" className="text-gray-300 hover:text-green-500 transition duration-300 flex items-center space-x-1">
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              <Link to="/cars" className="text-gray-300 hover:text-green-500 transition duration-300">
                Our Fleet
              </Link>
              <Link to="/about" className="text-gray-300 hover:text-green-500 transition duration-300">
                About Us
              </Link>
              <Link to="/contact" className="text-gray-300 hover:text-green-500 transition duration-300">
                Contact
              </Link>
            </nav>

            {/* Mobile Search Button */}
            <button className="lg:hidden text-gray-300 hover:text-green-500 transition duration-300">
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Search Bar */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search cars..."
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

              {/* Mobile Search Results */}
              {showSearchResults && (
                <div className="mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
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
                      No cars found
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
              <nav className="flex flex-col space-y-4">
                <Link 
                  to="/" 
                  className="text-gray-300 hover:text-green-500 transition duration-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  to="/cars" 
                  className="text-gray-300 hover:text-green-500 transition duration-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Our Fleet
                </Link>
                <Link 
                  to="/about" 
                  className="text-gray-300 hover:text-green-500 transition duration-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link 
                  to="/contact" 
                  className="text-gray-300 hover:text-green-500 transition duration-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative h-96 bg-gradient-to-r from-gray-900 to-black">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&h=600&fit=crop')"
          }}
        />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">
              Premium Car Rental for Your 
              <span className="text-green-500"> Perfect Tour</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Experience luxury and comfort with our premium fleet. Book your dream car today and explore in style.
            </p>
            <Link 
              to="/cars"
              className="bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-8 rounded-lg transform hover:scale-105 transition duration-300 flex items-center space-x-2 inline-block"
            >
              <span>Explore Cars</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Badges Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {badges.map((badge, index) => (
              <div 
                key={index}
                className="bg-gray-800 rounded-xl p-4 text-center transform hover:scale-105 transition duration-300 border border-gray-700 hover:border-green-500"
              >
                <badge.icon className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-200">{badge.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cars Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-green-500">Premium Fleet</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choose from our carefully curated collection of premium vehicles for your next adventure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div
                key={car.id}
                className="bg-gray-800 rounded-2xl overflow-hidden transform hover:scale-105 transition duration-500 border border-gray-700 hover:border-green-500"
                onMouseEnter={() => setHoveredCard(car.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-48 object-cover transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    Featured
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-black/80 px-2 py-1 rounded-full">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">{car.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white">{car.name}</h3>
                      <p className="text-gray-400 text-sm">{car.type}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-green-500 font-bold text-xl">
                        <IndianRupee className="h-5 w-5" />
                        <span>{car.price.toLocaleString()}</span>
                      </div>
                      <p className="text-gray-400 text-sm">per day</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {car.features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <button 
                      onClick={() => handleViewDetails(car.id)}
                      className="flex-1 bg-transparent border border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-bold py-3 rounded-lg transition duration-300"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => handleWhatsAppBooking(car)}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-black font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/cars"
              className="bg-transparent border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center space-x-2"
            >
              <span>View All Cars</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                About <span className="text-green-500">TourRide</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Welcome to TourRide, your premier car rental service for unforgettable tours and adventures. 
                We understand that every journey deserves the perfect vehicle, and we're here to make that happen.
              </p>
              <p className="text-gray-300 text-lg mb-8">
                With over 5 years of experience in the travel industry, we've curated a fleet of premium vehicles 
                that combine luxury, reliability, and comfort. Our mission is to provide you with seamless rental 
                experiences that elevate your travel adventures.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-300">24/7 Roadside Assistance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-300">Flexible Booking Options</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-300">All India Tour Packages</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-300">GPS Navigation Included</span>
                </div>
              </div>

              <Link 
                to="/about"
                className="bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-8 rounded-lg transition duration-300 inline-block"
              >
                Learn More About Us
              </Link>
            </div>

            <div className="relative">
              <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-gray-900 rounded-xl">
                    <Users className="h-8 w-8 text-green-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">10K+</div>
                    <div className="text-gray-400">Happy Customers</div>
                  </div>
                  <div className="text-center p-6 bg-gray-900 rounded-xl">
                    <Car className="h-8 w-8 text-green-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">500+</div>
                    <div className="text-gray-400">Vehicles</div>
                  </div>
                  <div className="text-center p-6 bg-gray-900 rounded-xl">
                    <MapPin className="h-8 w-8 text-green-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">50+</div>
                    <div className="text-gray-400">Cities</div>
                  </div>
                  <div className="text-center p-6 bg-gray-900 rounded-xl">
                    <Award className="h-8 w-8 text-green-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">15+</div>
                    <div className="text-gray-400">Awards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Car className="h-8 w-8 text-green-500" />
                <span className="text-2xl font-bold text-white">TourRide</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Your trusted partner for premium car rentals. Experience the joy of traveling with our luxury fleet and exceptional service.
              </p>
              <div className="flex space-x-4">
                <Facebook className="h-6 w-6 text-gray-400 hover:text-green-500 cursor-pointer transition duration-300" />
                <Twitter className="h-6 w-6 text-gray-400 hover:text-green-500 cursor-pointer transition duration-300" />
                <Instagram className="h-6 w-6 text-gray-400 hover:text-green-500 cursor-pointer transition duration-300" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-green-500 transition duration-300">Home</Link></li>
                <li><Link to="/cars" className="text-gray-400 hover:text-green-500 transition duration-300">Our Fleet</Link></li>
                <li><Link to="/pricing" className="text-gray-400 hover:text-green-500 transition duration-300">Pricing</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-green-500 transition duration-300">About Us</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-green-500 transition duration-300">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-4">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-green-500" />
                  <span className="text-gray-400">+91 73857 20313</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-green-500" />
                  <span className="text-gray-400">hello@tourride.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-green-500" />
                  <span className="text-gray-400">Mumbai, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 TourRide. All rights reserved. | Made with ❤️ for amazing journeys
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CarRentalWebsite;