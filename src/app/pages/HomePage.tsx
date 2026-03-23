import { Link } from "react-router";
import {
  Calendar,
  Users,
  Award,
  TrendingUp,
  ArrowRight,
  PlayCircle,
  Vote,
  Upload,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import CountdownTimer from "../components/CountdownTimer";
import {
  mockContestants,
  mockEvents,
  mockNews,
  mockSiteStats,
} from "../data/mockData";
import { getMainCategories } from "../data/categories";

export default function HomePage() {
  const upcomingEvent = mockEvents.find(
    (e) => e.date > new Date(),
  );
  const mainCategories = getMainCategories();
  const finalists = mockContestants
    .filter((c) => c.status === "finalist")
    .slice(0, 4);
  const featuredNews = mockNews
    .filter((n) => n.featured)
    .slice(0, 2);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-700 via-pink-600 to-orange-500 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 backdrop-blur-sm border-white/30">
              Season 2026 Now Open
            </Badge>
            <h1 className="text-4xl md:text-6xl mb-6">
              Mitunguu Talent Show
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Discover. Perform. Shine. Celebrating exceptional
              talent in Meru County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                asChild
                className="bg-white text-purple-700 hover:bg-white/90"
              >
                <Link to="/submit">
                  <Upload className="mr-2 h-5 w-5" />
                  Submit Your Talent
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white bg-transparent hover:bg-white/10"
              >
                <Link to="/vote">
                  <Vote className="mr-2 h-5 w-5" />
                  Vote Now
                </Link>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                asChild
                className="text-white hover:bg-white/10"
              >
                <Link to="/contestants">
                  View Contestants
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Timer */}
      {upcomingEvent && (
        <section className="bg-slate-50 border-b">
          <div className="container mx-auto px-4 py-8">
            <CountdownTimer
              targetDate={upcomingEvent.date}
              eventTitle={upcomingEvent.title}
            />
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">
                    {mockSiteStats.totalContestants}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Contestants
                  </p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">
                    {mockSiteStats.totalVotes.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Votes Cast
                  </p>
                </div>
                <Vote className="h-8 w-8 text-pink-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">
                    {mockSiteStats.totalCategories}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Categories
                  </p>
                </div>
                <Award className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">
                    {mockSiteStats.activeEvents}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Active Events
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Category Highlight - Mister & Miss Mitunguu */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Main Category</Badge>
            <h2 className="text-3xl md:text-4xl mb-4">
              Mister & Miss Mitunguu
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The crown jewel of our talent show - celebrating
              poise, confidence, and charisma
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {mainCategories.map((category) => (
              <Card
                key={category.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Award className="h-16 w-16 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold">
                      {category.name}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <Button asChild className="w-full">
                    <Link to={`/categories/${category.id}`}>
                      View Contestants & Vote
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Finalists */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl mb-2">
              Featured Finalists
            </h2>
            <p className="text-muted-foreground">
              Meet our exceptional contestants
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/contestants">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {finalists.map((contestant) => (
            <Card
              key={contestant.id}
              className="overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={contestant.photoUrl}
                  alt={contestant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold mb-1">
                    {contestant.name}
                  </h3>
                  <p className="text-sm text-white/80">
                    {contestant.location}
                  </p>
                </div>
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2">
                  {contestant.category
                    .replace("-", " ")
                    .toUpperCase()}
                </Badge>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {contestant.bio}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="w-full"
                >
                  <Link to={`/contestants/${contestant.id}`}>
                    View Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* All Categories */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Talent Categories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From music to martial arts, we celebrate all forms
              of talent
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-8">
            {[
              "Music - Vocal",
              "Music - Instrumental",
              "Dance - Solo",
              "Dance - Group",
              "Comedy",
              "Spoken Word",
              "Drama",
              "Magic",
              "Visual Arts",
              "Fashion Design",
              "Martial Arts",
              "Culinary Arts",
            ].map((cat) => (
              <Card
                key={cat}
                className="hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardContent className="p-4 text-center">
                  <p className="text-sm font-medium">{cat}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild>
              <Link to="/categories">
                Explore All Categories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl mb-2">
              Latest News & Updates
            </h2>
            <p className="text-muted-foreground">
              Stay informed about the talent show
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/news">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featuredNews.map((article) => (
            <Card
              key={article.id}
              className="overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-48 overflow-hidden">
                {article.imageUrl && (
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                )}
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">
                    {article.category}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {article.publishDate.toLocaleDateString()}
                  </span>
                </div>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription>
                  {article.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" asChild className="p-0">
                  <Link to={`/news/${article.id}`}>
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      {upcomingEvent && (
        <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Calendar className="h-12 w-12 mx-auto mb-4" />
              <h2 className="text-3xl mb-4">Next Event</h2>
              <h3 className="text-2xl mb-2">
                {upcomingEvent.title}
              </h3>
              <p className="text-lg text-white/90 mb-6">
                {upcomingEvent.date.toLocaleDateString(
                  "en-US",
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  },
                )}{" "}
                at {upcomingEvent.time}
              </p>
              {upcomingEvent.venue && (
                <p className="text-white/80 mb-8">
                  {upcomingEvent.venue}
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  asChild
                  className="bg-white text-purple-700 hover:bg-white/90"
                >
                  <Link to={`/events/${upcomingEvent.id}`}>
                    Event Details
                  </Link>
                </Button>
                {upcomingEvent.isLive && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    <PlayCircle className="mr-2 h-5 w-5" />
                    Watch Live
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl mb-4">
              Ready to Showcase Your Talent?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of talented individuals from Meru
              County. Submit your entry today and take the first
              step toward stardom!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-white text-purple-700 hover:bg-white/90"
              >
                <Link to="/submit">
                  <Upload className="mr-2 h-5 w-5" />
                  Submit Your Talent
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white bg-transparent hover:bg-white/10"
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Social Media & Share */}
      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl mb-4">
            Follow Us on Social Media
          </h3>
          <p className="text-muted-foreground mb-6">
            Stay connected and never miss an update
          </p>
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              Facebook
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              Instagram
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              Twitter
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              YouTube
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}