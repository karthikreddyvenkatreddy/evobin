import { MapPin, Navigation, Phone, Clock, Star, Filter, Search, MessageSquare } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { FeedbackRating } from "../FeedbackRating";
import { useState } from "react";

export function MapPage() {
  const [showFeedback, setShowFeedback] = useState(false);
  
  const collectionCenters = [
    {
      id: 1,
      name: "Green Tech Recycling Center",
      address: "123 Eco Street, Green District",
      distance: "1.2 km",
      rating: 4.8,
      reviews: 156,
      phone: "+1 234-567-8900",
      hours: "Mon-Sat: 9AM-6PM",
      types: ["Smartphones", "Laptops", "Tablets"],
      open: true
    },
    {
      id: 2,
      name: "EcoHub Collection Point",
      address: "456 Sustainability Ave, Eco Zone",
      distance: "2.5 km",
      rating: 4.6,
      reviews: 89,
      phone: "+1 234-567-8901",
      hours: "Mon-Fri: 10AM-5PM",
      types: ["All Electronics", "Batteries"],
      open: true
    },
    {
      id: 3,
      name: "TechCycle Facility",
      address: "789 Recycle Road, Tech Park",
      distance: "3.8 km",
      rating: 4.9,
      reviews: 234,
      phone: "+1 234-567-8902",
      hours: "Daily: 8AM-8PM",
      types: ["Large Appliances", "Computers"],
      open: false
    },
    {
      id: 4,
      name: "City E-Waste Drop-off",
      address: "321 Municipal Way, Downtown",
      distance: "4.2 km",
      rating: 4.5,
      reviews: 67,
      phone: "+1 234-567-8903",
      hours: "Mon-Sat: 9AM-5PM",
      types: ["Small Devices", "Cables"],
      open: true
    }
  ];

  const filterCategories = [
    { label: "Open Now", checked: true },
    { label: "Smartphones", checked: false },
    { label: "Laptops", checked: false },
    { label: "Batteries", checked: false },
    { label: "Large Appliances", checked: false }
  ];

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Collection Centers Map</h1>
          <p className="text-muted-foreground">
            Find the nearest e-waste collection and recycling centers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <Card className="lg:col-span-1 border-none shadow-md h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search */}
              <div className="space-y-2">
                <Label>Search Location</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Enter zip code or city" 
                    className="pl-10 bg-input-background"
                  />
                </div>
              </div>

              {/* Distance */}
              <div className="space-y-2">
                <Label>Distance</Label>
                <select className="w-full px-3 py-2 bg-input-background border border-border rounded-lg">
                  <option>Within 5 km</option>
                  <option>Within 10 km</option>
                  <option>Within 25 km</option>
                  <option>Within 50 km</option>
                </select>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <Label>Categories</Label>
                {filterCategories.map((category, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Checkbox id={`filter-${index}`} defaultChecked={category.checked} />
                    <label
                      htmlFor={`filter-${index}`}
                      className="text-sm cursor-pointer"
                    >
                      {category.label}
                    </label>
                  </div>
                ))}
              </div>

              {/* Sort By */}
              <div className="space-y-2">
                <Label>Sort By</Label>
                <select className="w-full px-3 py-2 bg-input-background border border-border rounded-lg">
                  <option>Distance (Nearest)</option>
                  <option>Rating (Highest)</option>
                  <option>Most Reviews</option>
                </select>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90">
                Apply Filters
              </Button>
            </CardContent>
          </Card>

          {/* Map and List */}
          <div className="lg:col-span-3 space-y-6">
            {/* Map Frame */}
            <Card className="border-none shadow-md">
              <CardContent className="p-0">
                <div className="w-full h-[400px] bg-secondary rounded-lg relative overflow-hidden">
                  {/* Map Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                      <h3 className="mb-2">Interactive Map</h3>
                      <p className="text-muted-foreground">
                        Map showing collection centers would appear here
                      </p>
                    </div>
                  </div>
                  
                  {/* Map Pins */}
                  <div className="absolute top-[25%] left-[30%] w-10 h-10 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-bounce">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute top-[45%] right-[35%] w-10 h-10 bg-accent rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute bottom-[30%] left-[55%] w-10 h-10 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>

                  {/* Current Location Button */}
                  <Button 
                    size="icon"
                    className="absolute bottom-4 right-4 bg-white text-primary hover:bg-white/90 shadow-lg"
                  >
                    <Navigation className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Centers List */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3>Nearby Centers ({collectionCenters.length})</h3>
                <Badge variant="secondary">{collectionCenters.filter(c => c.open).length} Open Now</Badge>
              </div>

              <div className="space-y-4">
                {collectionCenters.map((center) => (
                  <Card key={center.id} className="border-none shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <MapPin className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4>{center.name}</h4>
                                {center.open && (
                                  <Badge className="bg-accent">Open</Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-1">
                                {center.address}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Navigation className="h-3 w-3" />
                                  {center.distance}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                  {center.rating} ({center.reviews})
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-3">
                            {center.types.map((type, index) => (
                              <Badge key={index} variant="secondary">
                                {type}
                              </Badge>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {center.hours}
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {center.phone}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Get Directions
                          </Button>
                          <Button size="sm" variant="outline">
                            Call Now
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setShowFeedback(true)}
                          >
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Review
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Feedback Section */}
            {showFeedback && (
              <div className="mt-6">
                <FeedbackRating 
                  title="Rate This Collection Center"
                  description="Share your experience to help others"
                  onSubmit={(rating, feedback) => {
                    console.log("Rating:", rating, "Feedback:", feedback);
                    setTimeout(() => setShowFeedback(false), 3000);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
