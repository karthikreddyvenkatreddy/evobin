import { Calendar, MapPin, Users, Clock, Plus, Filter, Search, Bell } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function EventsPage() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Community E-Waste Collection Drive",
      date: "Nov 15, 2024",
      time: "9:00 AM - 2:00 PM",
      location: "Central Park, Downtown",
      attendees: 156,
      category: "Collection Drive",
      image: true,
      registered: false,
      featured: true
    },
    {
      id: 2,
      title: "Safe Device Disassembly Workshop",
      date: "Nov 20, 2024",
      time: "3:00 PM - 5:00 PM",
      location: "EcoHub Community Center",
      attendees: 45,
      category: "Workshop",
      image: false,
      registered: true,
      featured: false
    },
    {
      id: 3,
      title: "E-Waste Awareness Campaign",
      date: "Nov 25, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "City Mall, Main Square",
      attendees: 234,
      category: "Campaign",
      image: true,
      registered: false,
      featured: true
    },
    {
      id: 4,
      title: "Corporate Recycling Partnership Meet",
      date: "Dec 1, 2024",
      time: "2:00 PM - 4:00 PM",
      location: "Virtual Event",
      attendees: 89,
      category: "Partnership",
      image: false,
      registered: false,
      featured: false
    }
  ];

  const pastEvents = [
    {
      id: 1,
      title: "October Collection Drive",
      date: "Oct 15, 2024",
      attendees: 312,
      collected: "850 kg",
      impact: "2,380 kg CO₂ saved"
    },
    {
      id: 2,
      title: "Electronics Recycling Fair",
      date: "Sep 28, 2024",
      attendees: 567,
      collected: "1,250 kg",
      impact: "3,500 kg CO₂ saved"
    },
    {
      id: 3,
      title: "School Awareness Program",
      date: "Sep 10, 2024",
      attendees: 450,
      collected: "320 kg",
      impact: "896 kg CO₂ saved"
    }
  ];

  const eventTypes = [
    { name: "Collection Drives", count: 12, icon: "📦" },
    { name: "Workshops", count: 8, icon: "🎓" },
    { name: "Campaigns", count: 6, icon: "📢" },
    { name: "Partnerships", count: 4, icon: "🤝" }
  ];

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2">Events Calendar</h1>
            <p className="text-muted-foreground">
              Join community events, workshops, and recycling drives
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {eventTypes.map((type, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{type.icon}</span>
                  <Badge variant="secondary">{type.count}</Badge>
                </div>
                <h4 className="mb-1">{type.name}</h4>
                <p className="text-sm text-muted-foreground">This month</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="registered">My Events</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  className="pl-10 bg-input-background w-64"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Upcoming Events */}
          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className={`border-none shadow-md hover:shadow-lg transition-shadow ${event.featured ? "ring-2 ring-primary" : ""}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {event.image ? (
                      <div className="lg:col-span-1 aspect-video lg:aspect-square bg-secondary overflow-hidden rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400"
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="lg:col-span-1 aspect-video lg:aspect-square bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none flex items-center justify-center">
                        <Calendar className="h-20 w-20 text-primary" />
                      </div>
                    )}

                    <div className="lg:col-span-2 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          {event.featured && (
                            <Badge className="mb-2 bg-primary">Featured Event</Badge>
                          )}
                          <h3 className="mb-2">{event.title}</h3>
                          <Badge variant="secondary">{event.category}</Badge>
                        </div>
                        {event.registered && (
                          <Badge className="bg-accent">Registered ✓</Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span className="text-sm">{event.attendees} attendees</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button className={event.registered ? "bg-accent hover:bg-accent/90" : "bg-primary hover:bg-primary/90"}>
                          {event.registered ? "View Details" : "Register Now"}
                        </Button>
                        <Button variant="outline">
                          <Bell className="h-4 w-4 mr-2" />
                          Remind Me
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Create Your Own */}
            <Card className="border-none shadow-md bg-gradient-to-r from-primary/10 to-accent/10">
              <CardContent className="p-8 text-center">
                <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="mb-2">Organize Your Own Event</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Rally your community, organize a collection drive, or host an educational workshop. 
                  We'll help you make it a success!
                </p>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Registered Events */}
          <TabsContent value="registered" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>My Registered Events</CardTitle>
                <CardDescription>Events you're planning to attend</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.filter(e => e.registered).map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h4 className="mb-1">{event.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {event.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View Details</Button>
                        <Button size="sm" variant="outline">Cancel</Button>
                      </div>
                    </div>
                  ))}
                  {upcomingEvents.filter(e => e.registered).length === 0 && (
                    <div className="text-center py-12">
                      <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="mb-2">No Registered Events</h3>
                      <p className="text-muted-foreground mb-6">
                        Browse upcoming events and register to participate
                      </p>
                      <Button variant="outline">Browse Events</Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Past Events */}
          <TabsContent value="past" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Past Events Highlights</CardTitle>
                <CardDescription>Celebrating our community's achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {pastEvents.map((event) => (
                    <div key={event.id} className="p-6 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="mb-1">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">{event.date}</p>
                        </div>
                        <Badge className="bg-accent">Success ✓</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-white dark:bg-card rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{event.attendees}</div>
                          <div className="text-xs text-muted-foreground">Attendees</div>
                        </div>
                        <div className="text-center p-3 bg-white dark:bg-card rounded-lg">
                          <div className="text-2xl font-bold text-accent mb-1">{event.collected}</div>
                          <div className="text-xs text-muted-foreground">Collected</div>
                        </div>
                        <div className="text-center p-3 bg-white dark:bg-card rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{event.impact}</div>
                          <div className="text-xs text-muted-foreground">Impact</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-secondary/30">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="mb-2">Collective Impact</h3>
                <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-6">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">1,239</div>
                    <div className="text-sm text-muted-foreground">Total Attendees</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-accent mb-2">2,420kg</div>
                    <div className="text-sm text-muted-foreground">Total Collected</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">6,776kg</div>
                    <div className="text-sm text-muted-foreground">CO₂ Saved</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
