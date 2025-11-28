import { Trophy, Medal, Award, TrendingUp, Crown, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export function LeaderboardPage() {
  const topUsers = [
    {
      rank: 1,
      name: "Sarah Chen",
      points: 8450,
      recycled: "125.3 kg",
      badges: 12,
      streak: 45,
      change: "+2",
      avatar: "SC",
      color: "bg-yellow-500"
    },
    {
      rank: 2,
      name: "Alex Kumar",
      points: 7890,
      recycled: "110.8 kg",
      badges: 10,
      streak: 38,
      change: "-1",
      avatar: "AK",
      color: "bg-gray-400"
    },
    {
      rank: 3,
      name: "Maria Garcia",
      points: 7320,
      recycled: "98.5 kg",
      badges: 11,
      streak: 52,
      change: "+1",
      avatar: "MG",
      color: "bg-orange-600"
    },
    {
      rank: 4,
      name: "John Smith",
      points: 6890,
      recycled: "89.2 kg",
      badges: 9,
      streak: 28,
      change: "0",
      avatar: "JS",
      color: "bg-blue-500"
    },
    {
      rank: 5,
      name: "Priya Patel",
      points: 6450,
      recycled: "82.7 kg",
      badges: 8,
      streak: 31,
      change: "+3",
      avatar: "PP",
      color: "bg-purple-500"
    }
  ];

  const myRank = {
    rank: 42,
    name: "You",
    points: 2450,
    recycled: "45.2 kg",
    badges: 6,
    streak: 8,
    pointsToNext: 550,
    avatar: "YO",
    color: "bg-primary"
  };

  const weeklyTopUsers = [
    { rank: 1, name: "Alex Kumar", points: 450, avatar: "AK" },
    { rank: 2, name: "Sarah Chen", points: 420, avatar: "SC" },
    { rank: 3, name: "John Smith", points: 380, avatar: "JS" }
  ];

  const achievements = [
    { icon: "🏆", name: "Top Recycler", holders: 5, points: 1000 },
    { icon: "⚡", name: "Speed Demon", holders: 12, points: 500 },
    { icon: "🌍", name: "Planet Saver", holders: 23, points: 750 },
    { icon: "🔥", name: "Hot Streak", holders: 8, points: 600 },
    { icon: "👑", name: "Elite Member", holders: 3, points: 2000 },
    { icon: "💎", name: "Diamond Tier", holders: 15, points: 1500 }
  ];

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Global Leaderboard</h1>
          <p className="text-muted-foreground">
            Compete with eco-warriors worldwide and climb the ranks
          </p>
        </div>

        <Tabs defaultValue="global" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="global">Global</TabsTrigger>
            <TabsTrigger value="weekly">This Week</TabsTrigger>
            <TabsTrigger value="friends">Friends</TabsTrigger>
          </TabsList>

          <TabsContent value="global" className="space-y-6">
            {/* Your Rank Card */}
            <Card className="border-2 border-primary shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">#{myRank.rank}</div>
                      <div className="text-xs text-muted-foreground">Your Rank</div>
                    </div>
                    <div className="w-px h-12 bg-border"></div>
                    <div>
                      <div className="font-bold text-lg mb-1">{myRank.name}</div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Trophy className="h-4 w-4 text-primary" />
                          {myRank.points} pts
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="h-4 w-4 text-accent" />
                          {myRank.streak} day streak
                        </span>
                        <span>
                          {myRank.badges} badges
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-2">
                      {myRank.pointsToNext} pts to Rank #{myRank.rank - 1}
                    </div>
                    <Progress value={35} className="w-48 h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Leaderboard */}
              <div className="lg:col-span-2 space-y-4">
                {/* Top 3 Podium */}
                <Card className="border-none shadow-md bg-gradient-to-br from-yellow-50 to-orange-50">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-3 gap-4 items-end">
                      {/* 2nd Place */}
                      <div className="text-center order-1">
                        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-white shadow-lg">
                          <Medal className="h-10 w-10 text-white" />
                        </div>
                        <Badge variant="secondary" className="mb-2">#2</Badge>
                        <div className="font-bold">{topUsers[1].name}</div>
                        <div className="text-sm text-muted-foreground">{topUsers[1].points} pts</div>
                      </div>

                      {/* 1st Place */}
                      <div className="text-center order-2">
                        <Crown className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                        <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-white shadow-xl">
                          <Trophy className="h-12 w-12 text-white" />
                        </div>
                        <Badge className="mb-2 bg-yellow-500">#1</Badge>
                        <div className="font-bold text-lg">{topUsers[0].name}</div>
                        <div className="text-primary font-bold">{topUsers[0].points} pts</div>
                      </div>

                      {/* 3rd Place */}
                      <div className="text-center order-3">
                        <div className="w-20 h-20 bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-white shadow-lg">
                          <Award className="h-10 w-10 text-white" />
                        </div>
                        <Badge variant="secondary" className="mb-2">#3</Badge>
                        <div className="font-bold">{topUsers[2].name}</div>
                        <div className="text-sm text-muted-foreground">{topUsers[2].points} pts</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Ranks 4+ */}
                <Card className="border-none shadow-md">
                  <CardHeader>
                    <CardTitle>Top 100 Rankings</CardTitle>
                    <CardDescription>Updated in real-time</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {topUsers.slice(3).map((user) => (
                      <div
                        key={user.rank}
                        className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="text-2xl font-bold text-muted-foreground w-8">
                            #{user.rank}
                          </div>
                          <Avatar className={user.color}>
                            <AvatarFallback className="text-white">
                              {user.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>{user.recycled} recycled</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Zap className="h-3 w-3" />
                                {user.streak}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-primary">{user.points}</div>
                          <div className="text-xs text-muted-foreground">points</div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Side Stats */}
              <div className="space-y-6">
                {/* Achievements */}
                <Card className="border-none shadow-md">
                  <CardHeader>
                    <CardTitle>Elite Achievements</CardTitle>
                    <CardDescription>Rare badges & honors</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {achievements.map((achievement, index) => (
                        <div
                          key={index}
                          className="aspect-square rounded-lg bg-secondary/30 flex flex-col items-center justify-center text-center p-3 hover:bg-secondary/50 transition-colors cursor-pointer"
                        >
                          <div className="text-3xl mb-2">{achievement.icon}</div>
                          <div className="text-xs font-medium mb-1">{achievement.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {achievement.holders} holders
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Stats */}
                <Card className="border-none shadow-md">
                  <CardHeader>
                    <CardTitle>Community Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Total Users</span>
                        <span className="font-bold">50,234</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Active This Week</span>
                        <span className="font-bold text-accent">12,456</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Total E-Waste</span>
                        <span className="font-bold text-primary">2.5M kg</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">CO₂ Saved</span>
                        <span className="font-bold text-accent">8.2M kg</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>This Week's Top Performers</CardTitle>
                <CardDescription>Rankings reset every Monday</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {weeklyTopUsers.map((user) => (
                  <div
                    key={user.rank}
                    className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-muted-foreground w-8">
                        #{user.rank}
                      </div>
                      <Avatar className="bg-primary">
                        <AvatarFallback className="text-white">
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{user.name}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-accent" />
                      <span className="font-bold text-primary">{user.points} pts</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="friends" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="mb-2">Connect with Friends</h3>
                <p className="text-muted-foreground mb-6">
                  Invite friends to compete and track each other's progress
                </p>
                <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
                  Invite Friends
                </button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
