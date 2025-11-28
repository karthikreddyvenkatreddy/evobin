import { Gift, ShoppingBag, Star, Heart, Zap, Award, Crown, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";

export function RewardsPage() {
  const userPoints = 2450;
  const nextTier = 3000;
  const tierProgress = (userPoints / nextTier) * 100;

  const tiers = [
    { name: "Bronze", min: 0, color: "bg-orange-600", benefits: ["5% partner discounts", "Basic rewards access"] },
    { name: "Silver", min: 1000, color: "bg-gray-400", benefits: ["10% partner discounts", "Priority support", "Exclusive rewards"] },
    { name: "Gold", min: 3000, color: "bg-yellow-500", benefits: ["15% partner discounts", "VIP events", "Premium rewards", "Free shipping"] },
    { name: "Platinum", min: 5000, color: "bg-purple-500", benefits: ["20% partner discounts", "Personal advisor", "All rewards", "Partner perks"] }
  ];

  const rewards = [
    {
      id: 1,
      title: "$10 Amazon Gift Card",
      points: 1000,
      category: "Gift Cards",
      image: "🎁",
      available: 50,
      popular: true
    },
    {
      id: 2,
      title: "Eco-Friendly Water Bottle",
      points: 500,
      category: "Products",
      image: "💧",
      available: 25,
      popular: true
    },
    {
      id: 3,
      title: "$25 Best Buy Voucher",
      points: 2000,
      category: "Gift Cards",
      image: "🎫",
      available: 30,
      popular: false
    },
    {
      id: 4,
      title: "Plant a Tree Donation",
      points: 300,
      category: "Donations",
      image: "🌳",
      available: 100,
      popular: true
    },
    {
      id: 5,
      title: "Sustainable Tote Bag",
      points: 400,
      category: "Products",
      image: "👜",
      available: 40,
      popular: false
    },
    {
      id: 6,
      title: "$50 Restaurant Voucher",
      points: 3500,
      category: "Gift Cards",
      image: "🍽️",
      available: 15,
      popular: false
    },
    {
      id: 7,
      title: "Solar Charger",
      points: 1500,
      category: "Products",
      image: "☀️",
      available: 20,
      popular: false
    },
    {
      id: 8,
      title: "Ocean Cleanup Donation",
      points: 500,
      category: "Donations",
      image: "🌊",
      available: 200,
      popular: true
    }
  ];

  const partnerOffers = [
    { partner: "Tesla", offer: "10% off accessories", points: 0, tier: "Gold" },
    { partner: "Patagonia", offer: "15% off sustainable gear", points: 0, tier: "Silver" },
    { partner: "Whole Foods", offer: "$20 credit", points: 500, tier: "Bronze" },
    { partner: "Apple", offer: "Trade-in bonus +$50", points: 0, tier: "Gold" }
  ];

  const recentRedemptions = [
    { item: "Eco-Friendly Water Bottle", points: 500, date: "2 days ago", status: "Shipped" },
    { item: "Plant a Tree Donation", points: 300, date: "1 week ago", status: "Completed" },
    { item: "$10 Amazon Gift Card", points: 1000, date: "2 weeks ago", status: "Delivered" }
  ];

  const canAfford = (points: number) => points <= userPoints;

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Rewards Shop</h1>
          <p className="text-muted-foreground">
            Redeem your points for eco-friendly products, gift cards, and donations
          </p>
        </div>

        {/* Points Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 border-none shadow-md bg-gradient-to-r from-primary/10 to-accent/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Your Points Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">{userPoints.toLocaleString()}</div>
                  <p className="text-muted-foreground">Available Points</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90">
                  <Gift className="h-4 w-4 mr-2" />
                  Browse Rewards
                </Button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Progress to Gold Tier</span>
                  <span className="font-medium">{nextTier - userPoints} points to go</span>
                </div>
                <Progress value={tierProgress} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  Reach Gold tier to unlock exclusive rewards and 15% partner discounts!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-yellow-500" />
                Current Tier
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Crown className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-1">Silver</h3>
                <Badge className="bg-gray-400">Active Member</Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                  <span>10% partner discounts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                  <span>Priority support</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                  <span>Exclusive rewards</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="rewards" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="rewards">All Rewards</TabsTrigger>
            <TabsTrigger value="partners">Partner Offers</TabsTrigger>
            <TabsTrigger value="history">My Redemptions</TabsTrigger>
            <TabsTrigger value="tiers">Tier Benefits</TabsTrigger>
          </TabsList>

          {/* Rewards Catalog */}
          <TabsContent value="rewards" className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                <Button variant="outline" size="sm">All Categories</Button>
                <Button variant="outline" size="sm">Gift Cards</Button>
                <Button variant="outline" size="sm">Products</Button>
                <Button variant="outline" size="sm">Donations</Button>
              </div>
              <select className="px-3 py-2 bg-input-background border border-border rounded-lg text-sm">
                <option>Sort by: Popular</option>
                <option>Points: Low to High</option>
                <option>Points: High to Low</option>
                <option>Newest</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rewards.map((reward) => (
                <Card key={reward.id} className={`border-none shadow-md hover:shadow-lg transition-shadow relative ${!canAfford(reward.points) ? "opacity-60" : ""}`}>
                  {reward.popular && (
                    <Badge className="absolute top-3 right-3 bg-accent">Popular</Badge>
                  )}
                  <CardHeader>
                    <div className="text-6xl mb-3 text-center">{reward.image}</div>
                    <CardTitle className="text-lg">{reward.title}</CardTitle>
                    <CardDescription>
                      <Badge variant="secondary">{reward.category}</Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">{reward.points}</span>
                        <span className="text-sm text-muted-foreground">points</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{reward.available} available</p>
                      <Button
                        className={`w-full ${canAfford(reward.points) ? "bg-primary hover:bg-primary/90" : ""}`}
                        disabled={!canAfford(reward.points)}
                      >
                        {canAfford(reward.points) ? "Redeem Now" : "Not Enough Points"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Partner Offers */}
          <TabsContent value="partners" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Exclusive Partner Offers</CardTitle>
                <CardDescription>Special deals from our eco-friendly partners</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {partnerOffers.map((offer, index) => (
                    <div key={index} className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-border">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="mb-1">{offer.partner}</h4>
                          <p className="text-sm text-muted-foreground">{offer.offer}</p>
                        </div>
                        <Badge variant="secondary">{offer.tier}</Badge>
                      </div>
                      {offer.points > 0 ? (
                        <Button className="w-full mt-3 bg-primary hover:bg-primary/90">
                          Redeem for {offer.points} points
                        </Button>
                      ) : (
                        <Button className="w-full mt-3" variant="outline">
                          Auto-applied at checkout
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Redemption History */}
          <TabsContent value="history" className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Redemption History</CardTitle>
                <CardDescription>Track your past reward redemptions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentRedemptions.map((redemption, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <ShoppingBag className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{redemption.item}</div>
                          <div className="text-sm text-muted-foreground">{redemption.date}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={redemption.status === "Completed" || redemption.status === "Delivered" ? "bg-accent" : "bg-primary"}>
                          {redemption.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">{redemption.points} points</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tier Benefits */}
          <TabsContent value="tiers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tiers.map((tier, index) => (
                <Card key={index} className={`border-none shadow-md ${index === 1 ? "ring-2 ring-primary" : ""}`}>
                  <CardHeader>
                    <div className={`w-16 h-16 ${tier.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-center">{tier.name}</CardTitle>
                    <CardDescription className="text-center">{tier.min}+ points</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {tier.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Zap className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-none shadow-md bg-gradient-to-r from-primary/10 to-accent/10">
              <CardHeader>
                <CardTitle>Earn More Points</CardTitle>
                <CardDescription>Ways to boost your points balance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-white dark:bg-card rounded-lg">
                    <Award className="h-8 w-8 text-primary mb-2" />
                    <h4 className="mb-1">Recycle More</h4>
                    <p className="text-sm text-muted-foreground mb-2">Earn points for each device recycled</p>
                    <Button size="sm" variant="outline" className="w-full">
                      Upload Device <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                  <div className="p-4 bg-white dark:bg-card rounded-lg">
                    <Heart className="h-8 w-8 text-accent mb-2" />
                    <h4 className="mb-1">Refer Friends</h4>
                    <p className="text-sm text-muted-foreground mb-2">Get 300 points per referral</p>
                    <Button size="sm" variant="outline" className="w-full">
                      Invite Now <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                  <div className="p-4 bg-white dark:bg-card rounded-lg">
                    <Star className="h-8 w-8 text-yellow-500 mb-2" />
                    <h4 className="mb-1">Complete Challenges</h4>
                    <p className="text-sm text-muted-foreground mb-2">Bonus points for achievements</p>
                    <Button size="sm" variant="outline" className="w-full">
                      View Challenges <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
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
