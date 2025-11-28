import { Users, MessageSquare, Share2, Heart, ThumbsUp, Trophy, Camera, Send } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Textarea } from "../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export function CommunityPage() {
  const communityPosts = [
    {
      id: 1,
      author: "Sarah Chen",
      avatar: "SC",
      time: "2 hours ago",
      content: "Just recycled my old laptop and earned 300 points! The AI scanner made it so easy to identify all the components. Highly recommend the Green Tech Center on Main St! 🌱",
      likes: 24,
      comments: 5,
      shares: 3,
      image: true,
      achievement: "Eco Warrior"
    },
    {
      id: 2,
      author: "Alex Kumar",
      avatar: "AK",
      time: "5 hours ago",
      content: "Pro tip: Before recycling your smartphone, make sure to remove all accessories and cases. It makes the process much smoother and you can reuse or donate the accessories!",
      likes: 18,
      comments: 7,
      shares: 12
    },
    {
      id: 3,
      author: "Maria Garcia",
      avatar: "MG",
      time: "1 day ago",
      content: "Reached 100kg of e-waste recycled today! Started this journey 6 months ago and the impact tracker shows I've saved 280kg of CO₂. Every device counts! 💚",
      likes: 45,
      comments: 12,
      shares: 8,
      achievement: "Planet Saver"
    },
    {
      id: 4,
      author: "John Smith",
      avatar: "JS",
      time: "2 days ago",
      content: "Question: Does anyone know if old chargers and cables can be recycled at the same centers? I have about 20 of them!",
      likes: 8,
      comments: 15,
      shares: 2
    }
  ];

  const topContributors = [
    { name: "Sarah Chen", points: 8450, recycled: "125.3 kg", badge: "🏆" },
    { name: "Alex Kumar", points: 7890, recycled: "110.8 kg", badge: "🥈" },
    { name: "Maria Garcia", points: 7320, recycled: "98.5 kg", badge: "🥉" },
    { name: "John Smith", points: 6890, recycled: "89.2 kg", badge: "⭐" },
    { name: "Priya Patel", points: 6450, recycled: "82.7 kg", badge: "⭐" }
  ];

  const challenges = [
    {
      title: "30-Day Streak Challenge",
      description: "Recycle at least one item per week for 30 days",
      participants: 234,
      reward: "500 points + Special Badge",
      endDate: "15 days left"
    },
    {
      title: "Community Goal: 1000kg",
      description: "Help our community reach 1000kg recycled this month",
      participants: 456,
      progress: 67,
      reward: "Bonus points for all participants",
      endDate: "8 days left"
    },
    {
      title: "Refer a Friend",
      description: "Invite 3 friends to join the platform",
      participants: 123,
      reward: "300 points per friend",
      endDate: "Ongoing"
    }
  ];

  const successStories = [
    {
      name: "Emma Wilson",
      story: "Started with just one old phone, now I've recycled 50+ devices from my workplace",
      impact: "142kg CO₂ saved",
      avatar: "EW"
    },
    {
      name: "David Lee",
      story: "Organized a community e-waste collection event that gathered 500kg in one day",
      impact: "Community leader",
      avatar: "DL"
    },
    {
      name: "Lisa Brown",
      story: "Turned my passion for recycling into educating others. Now running workshops!",
      impact: "50+ people educated",
      avatar: "LB"
    }
  ];

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Community Hub</h1>
          <p className="text-muted-foreground">
            Connect with fellow eco-warriors, share achievements, and inspire others
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="bg-primary">
                    <AvatarFallback className="text-white">YO</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-3">
                    <Textarea 
                      placeholder="Share your recycling story, tips, or achievements..."
                      className="bg-input-background min-h-[80px]"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Camera className="h-4 w-4 mr-2" />
                          Photo
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trophy className="h-4 w-4 mr-2" />
                          Achievement
                        </Button>
                      </div>
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        <Send className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Community Feed */}
            <Tabs defaultValue="recent" className="space-y-4">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="following">Following</TabsTrigger>
              </TabsList>

              <TabsContent value="recent" className="space-y-4">
                {communityPosts.map((post) => (
                  <Card key={post.id} className="border-none shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="bg-primary">
                          <AvatarFallback className="text-white">{post.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{post.author}</span>
                            {post.achievement && (
                              <Badge className="bg-accent">{post.achievement}</Badge>
                            )}
                            <span className="text-sm text-muted-foreground">• {post.time}</span>
                          </div>
                          <p className="mb-4">{post.content}</p>
                          
                          {post.image && (
                            <div className="aspect-video bg-secondary rounded-lg mb-4 flex items-center justify-center">
                              <Camera className="h-12 w-12 text-muted-foreground" />
                            </div>
                          )}

                          <div className="flex items-center gap-6 pt-4 border-t border-border">
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                              <ThumbsUp className="h-4 w-4" />
                              <span className="text-sm">{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                              <MessageSquare className="h-4 w-4" />
                              <span className="text-sm">{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                              <Share2 className="h-4 w-4" />
                              <span className="text-sm">{post.shares}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="popular" className="space-y-4">
                <Card className="border-none shadow-md">
                  <CardContent className="p-12 text-center">
                    <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="mb-2">Most Popular Posts</h3>
                    <p className="text-muted-foreground">
                      Showing the most liked and shared posts this week
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="following" className="space-y-4">
                <Card className="border-none shadow-md">
                  <CardContent className="p-12 text-center">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="mb-2">Follow Community Members</h3>
                    <p className="text-muted-foreground mb-4">
                      Connect with other eco-warriors to see their updates
                    </p>
                    <Button className="bg-primary hover:bg-primary/90">
                      Discover People
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Contributors */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-accent" />
                  Top Contributors
                </CardTitle>
                <CardDescription>This month's leaders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{contributor.badge}</span>
                      <div>
                        <div className="font-medium text-sm">{contributor.name}</div>
                        <div className="text-xs text-muted-foreground">{contributor.recycled}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary text-sm">{contributor.points}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Active Challenges */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Active Challenges
                </CardTitle>
                <CardDescription>Join and compete</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {challenges.map((challenge, index) => (
                  <div key={index} className="p-4 bg-secondary/30 rounded-lg">
                    <h4 className="mb-2">{challenge.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>
                    {challenge.progress && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{challenge.progress}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent"
                            style={{ width: `${challenge.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{challenge.participants} participants</span>
                      <Badge variant="secondary">{challenge.endDate}</Badge>
                    </div>
                    <Button size="sm" className="w-full mt-3 bg-primary hover:bg-primary/90">
                      Join Challenge
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Success Stories */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Success Stories</CardTitle>
                <CardDescription>Inspiring community members</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {successStories.map((story, index) => (
                  <div key={index} className="p-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Avatar className="bg-accent w-10 h-10">
                        <AvatarFallback className="text-white text-sm">{story.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{story.name}</div>
                        <Badge variant="secondary" className="text-xs">{story.impact}</Badge>
                      </div>
                    </div>
                    <p className="text-sm italic">"{story.story}"</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
