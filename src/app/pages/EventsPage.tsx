import { Link } from 'react-router';
import { Calendar, MapPin, Clock, Ticket, PlayCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { mockEvents } from '../data/mockData';
import { getAllCategories } from '../data/categories';

export default function EventsPage() {
  const categories = getAllCategories();
  const upcomingEvents = mockEvents.filter(e => e.date >= new Date()).sort((a, b) => a.date.getTime() - b.date.getTime());
  const pastEvents = mockEvents.filter(e => e.date < new Date()).sort((a, b) => b.date.getTime() - a.date.getTime());

  const EventCard = ({ event }: { event: any }) => {
    const isUpcoming = event.date >= new Date();

    return (
      <Card className={`overflow-hidden ${isUpcoming ? 'hover:shadow-lg transition-shadow' : 'opacity-75'}`}>
        {event.imageUrl && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            {event.isLive && (
              <Badge className="absolute top-3 right-3 bg-red-500 animate-pulse">
                <div className="h-2 w-2 bg-white rounded-full mr-2" />
                LIVE
              </Badge>
            )}
          </div>
        )}
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <Badge variant={isUpcoming ? 'default' : 'secondary'}>
              {event.type.replace('-', ' ').toUpperCase()}
            </Badge>
            {!isUpcoming && <Badge variant="outline">Past Event</Badge>}
          </div>
          <CardTitle>{event.title}</CardTitle>
          <CardDescription>{event.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{event.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{event.time}</span>
            </div>
            {event.venue && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{event.venue}</span>
              </div>
            )}
            {event.ticketsAvailable && event.ticketPrice && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Ticket className="h-4 w-4" />
                <span>KES {event.ticketPrice}</span>
              </div>
            )}
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Featured Categories:</p>
            <div className="flex flex-wrap gap-2">
              {event.categories.slice(0, 3).map((catId: string) => {
                const category = categories.find(c => c.id === catId);
                return category ? (
                  <Badge key={catId} variant="outline" className="text-xs">{category.name}</Badge>
                ) : null;
              })}
              {event.categories.length > 3 && (
                <Badge variant="outline" className="text-xs">+{event.categories.length - 3} more</Badge>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            {event.isLive ? (
              <Button className="flex-1 bg-red-500 hover:bg-red-600">
                <PlayCircle className="mr-2 h-4 w-4" />
                Watch Live
              </Button>
            ) : isUpcoming && event.ticketsAvailable ? (
              <>
                <Button className="flex-1">
                  <Ticket className="mr-2 h-4 w-4" />
                  Get Tickets
                </Button>
                <Button variant="outline" asChild>
                  <Link to={`/events/${event.id}`}>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </>
            ) : (
              <Button variant="outline" asChild className="flex-1">
                <Link to={`/events/${event.id}`}>
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl mb-4">Events & Schedule</h1>
        <p className="text-lg text-muted-foreground">
          Stay updated with all auditions, live shows, and special events throughout the season
        </p>
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl mb-6">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div>
          <h2 className="text-2xl mb-6">Past Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}

      {upcomingEvents.length === 0 && pastEvents.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-4" />
            <p>No events scheduled at this time. Check back soon!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
