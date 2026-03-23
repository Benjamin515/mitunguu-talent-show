import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { mockEvents } from '../data/mockData';

export default function EventDetailPage() {
  const { eventId } = useParams();
  const event = mockEvents.find(e => e.id === eventId);

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Event not found</p>
            <Button asChild className="mt-4">
              <Link to="/events">Back to Events</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Button variant="ghost" asChild className="mb-6">
        <Link to="/events">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Events
        </Link>
      </Button>

      {event.imageUrl && (
        <div className="h-96 rounded-lg overflow-hidden mb-8">
          <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl mb-4">{event.title}</h1>
        <p className="text-lg text-muted-foreground mb-8">{event.description}</p>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Date</p>
                  <p className="text-sm text-muted-foreground">{event.date.toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Time</p>
                  <p className="text-sm text-muted-foreground">{event.time}</p>
                </div>
              </div>
              {event.venue && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Venue</p>
                    <p className="text-sm text-muted-foreground">{event.venue}</p>
                  </div>
                </div>
              )}
              {event.ticketsAvailable && event.ticketPrice && (
                <div className="flex items-center gap-3">
                  <Ticket className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Ticket Price</p>
                    <p className="text-sm text-muted-foreground">KES {event.ticketPrice}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Get Your Tickets</h3>
              {event.ticketsAvailable ? (
                <Button className="w-full">
                  <Ticket className="mr-2 h-4 w-4" />
                  Purchase Tickets
                </Button>
              ) : (
                <p className="text-muted-foreground">Free entry - No tickets required</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
