import { Bell, Check, CheckCheck, Filter, Trash2, Settings, Award, MapPin, Calendar, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { useState } from "react";

export function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "achievement",
      title: "New Badge Unlocked!",
      message: "Congratulations! You've earned the 'Eco Warrior' badge for recycling 10 devices.",
      time: "5 minutes ago",
      read: false,
      icon: <Award className="h-5 w-5" />
    },
    {
      id: 2,
      type: "event",
      title: "Event Reminder",
      message: "Community E-Waste Collection Drive starts tomorrow at Central Park, 9:00 AM.",
      time: "2 hours ago",
      read: false,
      icon: <Calendar className="h-5 w-5" />
    },
    {
      id: 3,
      type: "location",
      title: "New Collection Center Nearby",
      message: "A new EcoHub facility opened 2km from your location with extended hours.",
      time: "1 day ago",
      read: true,
      icon: <MapPin className="h-5 w-5" />
    },
    {
      id: 4,
      type: "milestone",
      title: "Milestone Achieved!",
      message: "You've recycled 50kg of e-waste and saved 140kg of CO₂. Amazing work!",
      time: "2 days ago",
      read: true,
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      id: 5,
      type: "achievement",
      title: "Leaderboard Update",
      message: "You've moved up to rank #42! Just 550 points to reach #41.",
      time: "3 days ago",
      read: true,
      icon: <Award className="h-5 w-5" />
    },
    {
      id: 6,
      type: "event",
      title: "Workshop Registration Open",
      message: "Safe Device Disassembly Workshop on Nov 20. Limited spots available!",
      time: "4 days ago",
      read: true,
      icon: <Calendar className="h-5 w-5" />
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "achievement":
        return "text-accent bg-accent/10";
      case "event":
        return "text-primary bg-primary/10";
      case "location":
        return "text-blue-600 bg-blue-50";
      case "milestone":
        return "text-yellow-600 bg-yellow-50";
      default:
        return "text-muted-foreground bg-secondary";
    }
  };

  const filterByType = (type: string) => {
    return type === "all" 
      ? notifications 
      : notifications.filter(n => n.type === type);
  };

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 flex items-center gap-2">
              <Bell className="h-8 w-8" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="bg-destructive">{unreadCount}</Badge>
              )}
            </h1>
            <p className="text-muted-foreground">
              Stay updated with your recycling activities and community events
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
              <CheckCheck className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Preferences
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Unread</p>
                  <p className="text-3xl font-bold text-destructive">{unreadCount}</p>
                </div>
                <Bell className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total</p>
                  <p className="text-3xl font-bold text-primary">{notifications.length}</p>
                </div>
                <CheckCheck className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">This Week</p>
                  <p className="text-3xl font-bold text-accent">12</p>
                </div>
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Achievements</p>
                  <p className="text-3xl font-bold text-yellow-600">5</p>
                </div>
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="achievement">Achievements</TabsTrigger>
              <TabsTrigger value="event">Events</TabsTrigger>
              <TabsTrigger value="milestone">Milestones</TabsTrigger>
            </TabsList>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          {["all", "achievement", "event", "milestone"].map((tabValue) => (
            <TabsContent key={tabValue} value={tabValue} className="space-y-3">
              {filterByType(tabValue).length === 0 ? (
                <Card className="border-none shadow-md">
                  <CardContent className="p-12 text-center">
                    <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="mb-2">No Notifications</h3>
                    <p className="text-muted-foreground">
                      You're all caught up! Check back later for updates.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filterByType(tabValue).map((notification) => (
                  <Card
                    key={notification.id}
                    className={`border-none shadow-md transition-all ${
                      !notification.read ? "bg-primary/5 border-l-4 border-l-primary" : ""
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getNotificationColor(notification.type)}`}>
                          {notification.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="mb-1">{notification.title}</h4>
                              {!notification.read && (
                                <Badge className="bg-destructive text-xs">New</Badge>
                              )}
                            </div>
                            <span className="text-sm text-muted-foreground">{notification.time}</span>
                          </div>
                          <p className="text-muted-foreground mb-4">{notification.message}</p>
                          <div className="flex gap-2">
                            {!notification.read && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => markAsRead(notification.id)}
                              >
                                <Check className="h-3 w-3 mr-1" />
                                Mark as Read
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <Trash2 className="h-3 w-3 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Notification Settings */}
        <Card className="border-none shadow-md mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Notification Preferences
            </CardTitle>
            <CardDescription>Manage how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="mb-1">Achievement Alerts</h4>
                    <p className="text-sm text-muted-foreground">Get notified about badges and milestones</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
              <div className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="mb-1">Event Reminders</h4>
                    <p className="text-sm text-muted-foreground">Reminders about upcoming events</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
              <div className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="mb-1">Location Updates</h4>
                    <p className="text-sm text-muted-foreground">New facilities and centers nearby</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
              <div className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="mb-1">Weekly Summary</h4>
                    <p className="text-sm text-muted-foreground">Weekly recap of your impact</p>
                  </div>
                  <input type="checkbox" className="rounded" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
