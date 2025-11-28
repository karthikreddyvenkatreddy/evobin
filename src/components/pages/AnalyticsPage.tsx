import { TrendingUp, Download, Calendar, BarChart3, PieChart, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";
import { Badge } from "../ui/badge";

export function AnalyticsPage() {
  const monthlyData = [
    { month: "Jan", recycled: 5.2, co2: 14.5, points: 450 },
    { month: "Feb", recycled: 7.8, co2: 21.8, points: 680 },
    { month: "Mar", recycled: 6.4, co2: 17.9, points: 520 },
    { month: "Apr", recycled: 9.1, co2: 25.4, points: 780 },
    { month: "May", recycled: 8.3, co2: 23.2, points: 690 },
    { month: "Jun", recycled: 10.5, co2: 29.3, points: 890 },
    { month: "Jul", recycled: 12.2, co2: 34.1, points: 1020 },
    { month: "Aug", recycled: 11.8, co2: 32.9, points: 980 },
    { month: "Sep", recycled: 13.5, co2: 37.7, points: 1150 },
    { month: "Oct", recycled: 15.2, co2: 42.4, points: 1280 }
  ];

  const deviceTypeData = [
    { name: "Smartphones", value: 38, color: "#0077CC" },
    { name: "Laptops", value: 25, color: "#00C49A" },
    { name: "Tablets", value: 15, color: "#EAF3FA" },
    { name: "Batteries", value: 12, color: "#5A5A5A" },
    { name: "Other", value: 10, color: "#1A1A1A" }
  ];

  const comparisonData = [
    { category: "This Month", you: 15.2, average: 8.5, top: 25.3 },
    { category: "Last Month", you: 13.5, average: 7.8, top: 23.1 },
    { category: "3 Months Ago", you: 10.5, average: 6.9, top: 21.5 }
  ];

  const milestones = [
    { title: "First 10kg Recycled", date: "March 2024", achieved: true },
    { title: "50kg Milestone", date: "June 2024", achieved: true },
    { title: "100kg Milestone", date: "September 2024", achieved: true },
    { title: "150kg Target", date: "December 2024", achieved: false },
    { title: "Carbon Neutral Year", date: "2024 Goal", achieved: false }
  ];

  const impactMetrics = [
    { label: "Trees Saved", value: "23", unit: "trees", description: "Equivalent to planting 23 trees" },
    { label: "Water Conserved", value: "1,250", unit: "liters", description: "Enough for 8 days of drinking water" },
    { label: "Energy Saved", value: "456", unit: "kWh", description: "Powers a home for 15 days" },
    { label: "Landfill Avoided", value: "45.2", unit: "kg", description: "Kept out of landfills" }
  ];

  const downloadReport = (format: string) => {
    console.log(`Downloading ${format} report...`);
    // Simulate download
    alert(`Your ${format.toUpperCase()} report is being generated. You'll receive it via email shortly.`);
  };

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2">Analytics & Reports</h1>
            <p className="text-muted-foreground">
              Detailed insights into your recycling journey and environmental impact
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => downloadReport("pdf")}>
              <Download className="h-4 w-4 mr-2" />
              PDF Report
            </Button>
            <Button variant="outline" onClick={() => downloadReport("csv")}>
              <Download className="h-4 w-4 mr-2" />
              CSV Data
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {impactMetrics.map((metric, index) => (
            <Card key={index} className="border-none shadow-md">
              <CardHeader className="pb-3">
                <CardDescription>{metric.label}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-primary">{metric.value}</span>
                  <span className="text-sm text-muted-foreground">{metric.unit}</span>
                </div>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
            <TabsTrigger value="comparison">Comparison</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
          </TabsList>

          {/* Trends */}
          <TabsContent value="trends" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Recycling Trends Over Time
                </CardTitle>
                <CardDescription>Your monthly recycling activity and environmental impact</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorRecycled" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0077CC" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0077CC" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorCO2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00C49A" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#00C49A" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EAF3FA" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="recycled" stroke="#0077CC" fillOpacity={1} fill="url(#colorRecycled)" name="E-Waste (kg)" />
                    <Area type="monotone" dataKey="co2" stroke="#00C49A" fillOpacity={1} fill="url(#colorCO2)" name="CO₂ Saved (kg)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Points Earned Over Time</CardTitle>
                <CardDescription>Track your reward points accumulation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EAF3FA" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="points" stroke="#0077CC" strokeWidth={3} dot={{ fill: '#0077CC', r: 5 }} name="Points Earned" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Breakdown */}
          <TabsContent value="breakdown" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Device Type Distribution
                  </CardTitle>
                  <CardDescription>Breakdown by device category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie
                        data={deviceTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {deviceTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>Detailed Breakdown</CardTitle>
                  <CardDescription>Item counts and weights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deviceTypeData.map((device, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{device.name}</span>
                          <span className="text-sm text-muted-foreground">{device.value}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full transition-all"
                            style={{ width: `${device.value}%`, backgroundColor: device.color }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{Math.round((device.value / 100) * 38)} items</span>
                          <span>{((device.value / 100) * 45.2).toFixed(1)} kg</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Comparison */}
          <TabsContent value="comparison" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Performance Comparison
                </CardTitle>
                <CardDescription>Compare your recycling with community averages</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EAF3FA" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="you" fill="#0077CC" name="You" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="average" fill="#EAF3FA" name="Community Average" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="top" fill="#00C49A" name="Top 10%" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-none shadow-md bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-lg">Your Rank</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-primary mb-2">#42</div>
                  <p className="text-sm text-muted-foreground">Out of 50,234 users</p>
                  <Badge className="mt-3 bg-primary">Top 1%</Badge>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md bg-accent/5">
                <CardHeader>
                  <CardTitle className="text-lg">Above Average</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-accent mb-2">+79%</div>
                  <p className="text-sm text-muted-foreground">More than average user</p>
                  <Badge className="mt-3 bg-accent">Excellent</Badge>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md bg-yellow-50">
                <CardHeader>
                  <CardTitle className="text-lg">Goal Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-yellow-600 mb-2">152%</div>
                  <p className="text-sm text-muted-foreground">Of monthly target</p>
                  <Badge className="mt-3 bg-yellow-500">Exceeded</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Milestones */}
          <TabsContent value="milestones" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Your Milestones
                </CardTitle>
                <CardDescription>Track your recycling achievements over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-4 p-4 rounded-lg ${
                        milestone.achieved ? "bg-accent/10 border-2 border-accent" : "bg-secondary/30"
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          milestone.achieved ? "bg-accent" : "bg-secondary"
                        }`}
                      >
                        {milestone.achieved ? (
                          <Award className="h-6 w-6 text-white" />
                        ) : (
                          <span className="text-2xl">🔒</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className={milestone.achieved ? "text-accent" : ""}>{milestone.title}</h4>
                        <p className="text-sm text-muted-foreground">{milestone.date}</p>
                        {milestone.achieved && (
                          <Badge className="mt-2 bg-accent">Achieved ✓</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-gradient-to-r from-primary/10 to-accent/10">
              <CardHeader>
                <CardTitle>Certificate of Impact</CardTitle>
                <CardDescription>Recognize your environmental contribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Download an official certificate showcasing your recycling achievements and environmental impact.
                  Share it with your network to inspire others!
                </p>
                <Button className="bg-primary hover:bg-primary/90">
                  <Download className="h-4 w-4 mr-2" />
                  Download Certificate
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
