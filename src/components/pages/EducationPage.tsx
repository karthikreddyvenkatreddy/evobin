import { BookOpen, Video, FileText, Lightbulb, Shield, Recycle, Clock, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function EducationPage() {
  const articles = [
    {
      id: 1,
      title: "The Environmental Impact of E-Waste",
      description: "Understanding how improper disposal affects our planet",
      category: "Environment",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1689606646730-312a90287c99?w=400"
    },
    {
      id: 2,
      title: "Safe Device Disassembly Guide",
      description: "Step-by-step instructions for safely preparing devices",
      category: "Safety",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1608653206809-e6a8044173b0?w=400"
    },
    {
      id: 3,
      title: "Extending Device Lifespan",
      description: "Tips to make your electronics last longer",
      category: "Sustainability",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1652127691413-6cb8c0304aba?w=400"
    }
  ];

  const videos = [
    { id: 1, title: "How E-Waste Recycling Works", duration: "10:24", views: "45K" },
    { id: 2, title: "Safely Remove Battery from Smartphone", duration: "5:12", views: "23K" },
    { id: 3, title: "The Journey of Recycled Electronics", duration: "8:45", views: "67K" },
    { id: 4, title: "Worker Safety in Recycling Facilities", duration: "7:30", views: "12K" }
  ];

  const safetyGuides = [
    {
      device: "Smartphones",
      steps: [
        "Power off the device completely",
        "Remove SIM card and memory cards",
        "Factory reset to erase all data",
        "Remove phone case and screen protector",
        "Check for battery swelling (handle carefully if present)"
      ]
    },
    {
      device: "Laptops",
      steps: [
        "Backup all important data",
        "Perform full system wipe or encryption",
        "Remove the battery if possible",
        "Disconnect all peripherals",
        "Clean the exterior (avoid liquids near ports)"
      ]
    },
    {
      device: "Batteries",
      steps: [
        "Never puncture or crush batteries",
        "Tape over battery terminals",
        "Store in cool, dry place",
        "Keep away from metal objects",
        "Bring to certified battery recycling location"
      ]
    }
  ];

  const sustainabilityTips = [
    {
      title: "Repair Before Replace",
      description: "Consider professional repairs before buying new devices",
      icon: "🔧",
      impact: "Extends device life by 2-3 years"
    },
    {
      title: "Use Protective Cases",
      description: "Quality cases prevent damage and extend longevity",
      icon: "🛡️",
      impact: "Reduces repair needs by 60%"
    },
    {
      title: "Regular Maintenance",
      description: "Clean devices and update software regularly",
      icon: "⚙️",
      impact: "Improves performance and lifespan"
    },
    {
      title: "Proper Charging Habits",
      description: "Avoid overcharging and extreme temperatures",
      icon: "🔋",
      impact: "Extends battery life by 40%"
    },
    {
      title: "Buy Quality Products",
      description: "Invest in durable, repairable electronics",
      icon: "⭐",
      impact: "Longer lifespan, better resale value"
    },
    {
      title: "Sell or Donate",
      description: "Give working devices a second life",
      icon: "♻️",
      impact: "Reduces e-waste by 70%"
    }
  ];

  const workerSafetyInfo = [
    {
      hazard: "Heavy Metals",
      risk: "Lead, mercury exposure",
      prevention: "AI-powered identification, protective equipment"
    },
    {
      hazard: "Sharp Objects",
      risk: "Cuts and injuries",
      prevention: "Automated disassembly, safety gloves"
    },
    {
      hazard: "Toxic Fumes",
      risk: "Respiratory issues",
      prevention: "Proper ventilation, masks, chemical detection"
    },
    {
      hazard: "Battery Explosions",
      risk: "Fire and chemical burns",
      prevention: "AI battery detection, controlled environments"
    }
  ];

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Educational Resources</h1>
          <p className="text-muted-foreground">
            Learn about responsible e-waste disposal, safety, and sustainability
          </p>
        </div>

        <Tabs defaultValue="articles" className="space-y-6">
          <TabsList className="grid w-full max-w-3xl grid-cols-5">
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="safety">Safety Guides</TabsTrigger>
            <TabsTrigger value="tips">Sustainability</TabsTrigger>
            <TabsTrigger value="workers">Worker Safety</TabsTrigger>
          </TabsList>

          {/* Articles */}
          <TabsContent value="articles" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Card key={article.id} className="border-none shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
                  <div className="aspect-video bg-secondary overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{article.category}</Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{article.title}</CardTitle>
                    <CardDescription>{article.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Browse All Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {["E-Waste Impact", "Recycling Process", "Data Security", "Device Care", "Environmental Laws", "Circular Economy", "Toxic Materials", "Best Practices"].map((topic) => (
                    <button
                      key={topic}
                      className="p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors text-left"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Videos */}
          <TabsContent value="videos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videos.map((video) => (
                <Card key={video.id} className="border-none shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-video bg-secondary rounded-t-lg flex items-center justify-center relative">
                    <Video className="h-16 w-16 text-primary" />
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{video.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <span>{video.views} views</span>
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Safety Guides */}
          <TabsContent value="safety" className="space-y-6">
            <Card className="border-none shadow-md bg-yellow-50 border-2 border-yellow-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-800">
                  <Shield className="h-5 w-5" />
                  Important Safety Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="text-yellow-900">
                <p>
                  Always prioritize your safety when handling electronic devices. If you're unsure about any step, 
                  bring your device to a certified recycling center. Never attempt to disassemble lithium batteries 
                  or devices with visible damage.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-6">
              {safetyGuides.map((guide, index) => (
                <Card key={index} className="border-none shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      {guide.device} - Safe Disassembly Guide
                    </CardTitle>
                    <CardDescription>Follow these steps to prepare your device safely</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {guide.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
                            {stepIndex + 1}
                          </div>
                          <div className="flex-1 pt-1">
                            <p>{step}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sustainability Tips */}
          <TabsContent value="tips" className="space-y-6">
            <Card className="border-none shadow-md bg-gradient-to-r from-accent/10 to-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-accent" />
                  Extend Device Lifespan
                </CardTitle>
                <CardDescription>
                  Small changes can significantly reduce e-waste and save money
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sustainabilityTips.map((tip, index) => (
                <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-3 text-4xl">
                      {tip.icon}
                    </div>
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                    <CardDescription>{tip.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <div className="text-sm font-medium text-accent">Impact:</div>
                      <div className="text-sm">{tip.impact}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Did You Know?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="mb-2">
                    <strong>85% of e-waste</strong> ends up in landfills, but <strong>95%</strong> of it could be recycled or reused.
                  </p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="mb-2">
                    Extending device life by just <strong>one year</strong> can reduce CO₂ emissions by <strong>22%</strong> per device.
                  </p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="mb-2">
                    One million recycled smartphones can recover <strong>75 pounds of gold</strong> and <strong>772 pounds of silver</strong>.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Worker Safety */}
          <TabsContent value="workers" className="space-y-6">
            <Card className="border-none shadow-md bg-gradient-to-r from-primary/10 to-accent/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Protecting Workers Through Technology
                </CardTitle>
                <CardDescription>
                  How AI and automation enhance safety in e-waste recycling facilities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">
                  Our platform uses AI-powered identification to detect hazardous materials before they reach human workers, 
                  significantly reducing exposure to toxic substances and dangerous components.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workerSafetyInfo.map((info, index) => (
                <Card key={index} className="border-none shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">{info.hazard}</CardTitle>
                      <Badge variant="destructive">Hazard</Badge>
                    </div>
                    <CardDescription>Risk: {info.risk}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 bg-accent/10 rounded-lg border-l-4 border-accent">
                      <div className="font-medium text-sm mb-1">Prevention Measures:</div>
                      <p className="text-sm">{info.prevention}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>AI-Powered Safety Features</CardTitle>
                <CardDescription>How our platform protects workers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-secondary/30 rounded-lg">
                    <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium mb-1">Automated Hazard Detection</div>
                      <p className="text-sm text-muted-foreground">
                        AI identifies dangerous components before manual handling
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-secondary/30 rounded-lg">
                    <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium mb-1">Battery Risk Assessment</div>
                      <p className="text-sm text-muted-foreground">
                        Real-time evaluation of battery condition and explosion risk
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-secondary/30 rounded-lg">
                    <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium mb-1">Chemical Composition Analysis</div>
                      <p className="text-sm text-muted-foreground">
                        Identifies toxic materials requiring special handling
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-secondary/30 rounded-lg">
                    <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium mb-1">Worker Training Modules</div>
                      <p className="text-sm text-muted-foreground">
                        Interactive safety training based on detected hazards
                      </p>
                    </div>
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
