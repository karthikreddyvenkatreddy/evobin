import { Users, Package, TrendingUp, AlertCircle, Bell, Send, Edit, Trash2, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export function AdminPage() {
  const dashboardStats = [
    {
      title: "Total Users",
      value: "50,234",
      change: "+12.5%",
      icon: <Users className="h-5 w-5" />,
      color: "text-primary"
    },
    {
      title: "E-Waste Processed",
      value: "2.5M kg",
      change: "+8.3%",
      icon: <Package className="h-5 w-5" />,
      color: "text-accent"
    },
    {
      title: "Active Centers",
      value: "1,234",
      change: "+5.2%",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "text-blue-600"
    },
    {
      title: "Pending Issues",
      value: "23",
      change: "-15%",
      icon: <AlertCircle className="h-5 w-5" />,
      color: "text-orange-600"
    }
  ];

  const recentUsers = [
    { id: 1, name: "John Doe", email: "john@example.com", joined: "2 hours ago", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", joined: "5 hours ago", status: "Active" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", joined: "1 day ago", status: "Pending" },
    { id: 4, name: "Sarah Williams", email: "sarah@example.com", joined: "2 days ago", status: "Active" },
    { id: 5, name: "Tom Brown", email: "tom@example.com", joined: "3 days ago", status: "Inactive" }
  ];

  const contentData = [
    { id: 1, title: "Welcome to EvoBin", type: "Notification", date: "2024-10-10", status: "Published" },
    { id: 2, title: "New Feature: AI Scanner Update", type: "Announcement", date: "2024-10-12", status: "Published" },
    { id: 3, title: "Maintenance Schedule", type: "Alert", date: "2024-10-14", status: "Draft" },
    { id: 4, title: "Weekly Leaderboard Winners", type: "Notification", date: "2024-10-13", status: "Scheduled" }
  ];

  const notifications = [
    { id: 1, message: "New user registration spike detected", time: "10 min ago", type: "info" },
    { id: 2, message: "System backup completed successfully", time: "1 hour ago", type: "success" },
    { id: 3, message: "Server load above 80%", time: "2 hours ago", type: "warning" },
    { id: 4, message: "Database optimization required", time: "5 hours ago", type: "warning" }
  ];

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage platform content, users, and system notifications
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => (
            <Card key={index} className="border-none shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} bg-secondary p-3 rounded-lg`}>
                    {stat.icon}
                  </div>
                  <Badge variant="secondary" className="text-accent">
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Content Management */}
          <TabsContent value="content" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 border-none shadow-md">
                <CardHeader>
                  <CardTitle>Content Management</CardTitle>
                  <CardDescription>Manage announcements, articles, and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contentData.map((content) => (
                        <TableRow key={content.id}>
                          <TableCell className="font-medium">{content.title}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{content.type}</Badge>
                          </TableCell>
                          <TableCell>{content.date}</TableCell>
                          <TableCell>
                            <Badge
                              variant={content.status === "Published" ? "default" : "secondary"}
                              className={content.status === "Published" ? "bg-accent" : ""}
                            >
                              {content.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="icon" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>Create Content</CardTitle>
                  <CardDescription>Add new announcement</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contentType">Content Type</Label>
                    <select
                      id="contentType"
                      className="w-full px-3 py-2 bg-input-background border border-border rounded-lg"
                    >
                      <option>Notification</option>
                      <option>Announcement</option>
                      <option>Alert</option>
                      <option>Update</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="Enter title"
                      className="bg-input-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Enter message content"
                      className="bg-input-background min-h-[120px]"
                    />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Publish Content
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Push Notifications */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>Send Push Notification</CardTitle>
                  <CardDescription>Send instant updates to users</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="audience">Target Audience</Label>
                    <select
                      id="audience"
                      className="w-full px-3 py-2 bg-input-background border border-border rounded-lg"
                    >
                      <option>All Users</option>
                      <option>Active Users</option>
                      <option>Top Contributors</option>
                      <option>New Users</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notifTitle">Notification Title</Label>
                    <Input
                      id="notifTitle"
                      placeholder="Enter notification title"
                      className="bg-input-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notifMessage">Message</Label>
                    <Textarea
                      id="notifMessage"
                      placeholder="Enter notification message"
                      className="bg-input-background min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="schedule">Schedule</Label>
                    <select
                      id="schedule"
                      className="w-full px-3 py-2 bg-input-background border border-border rounded-lg"
                    >
                      <option>Send Now</option>
                      <option>Schedule for Later</option>
                    </select>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Send className="h-4 w-4 mr-2" />
                    Send Notification
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>Recent Notifications</CardTitle>
                  <CardDescription>System and user notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="flex items-start gap-3 p-4 bg-secondary/30 rounded-lg"
                      >
                        <div className={`p-2 rounded-lg ${
                          notif.type === "success" ? "bg-accent/20" :
                          notif.type === "warning" ? "bg-yellow-100" :
                          "bg-blue-100"
                        }`}>
                          <Bell className={`h-4 w-4 ${
                            notif.type === "success" ? "text-accent" :
                            notif.type === "warning" ? "text-yellow-600" :
                            "text-blue-600"
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* User Management */}
          <TabsContent value="users" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View and manage registered users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <Input
                    placeholder="Search users..."
                    className="max-w-md bg-input-background"
                  />
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.joined}</TableCell>
                        <TableCell>
                          <Badge
                            variant={user.status === "Active" ? "default" : "secondary"}
                            className={user.status === "Active" ? "bg-accent" : ""}
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">View</Button>
                            <Button size="sm" variant="outline">Edit</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>Monthly user registration trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-secondary/30 rounded-lg flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                      <p>Chart Placeholder</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>E-Waste Collection</CardTitle>
                  <CardDescription>Weekly collection statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-secondary/30 rounded-lg flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <Package className="h-12 w-12 mx-auto mb-2" />
                      <p>Chart Placeholder</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
