import { Link, useParams } from 'react-router';
import { ArrowLeft, Vote } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { getCategoryById } from '../data/categories';
import { mockContestants } from '../data/mockData';

export default function CategoryDetailPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = getCategoryById(categoryId as any);
  const contestants = mockContestants.filter(c => c.category === categoryId && c.status !== 'pending');

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Category not found</p>
            <Button asChild className="mt-4">
              <Link to="/categories">Back to Categories</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <Button variant="ghost" asChild className="mb-6">
        <Link to="/categories">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Categories
        </Link>
      </Button>

      {/* Category Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-4xl">{category.name}</h1>
          {category.isMainCategory && (
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">Main Category</Badge>
          )}
        </div>
        <p className="text-lg text-muted-foreground">{category.description}</p>
      </div>

      {/* Scoring Criteria */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg mb-4">Scoring Criteria</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {category.scoringCriteria.map((criteria, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">{criteria.component}</h4>
                  <Badge variant="secondary">{criteria.weight}%</Badge>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {criteria.metrics.map((metric, idx) => (
                    <li key={idx}>• {metric}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contestants */}
      <div className="mb-6">
        <h2 className="text-2xl mb-4">Contestants ({contestants.length})</h2>
      </div>

      {contestants.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {contestants.map(contestant => (
            <Card key={contestant.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={contestant.photoUrl}
                  alt={contestant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                {contestant.status === 'finalist' && (
                  <Badge className="absolute top-3 right-3 bg-yellow-500">Finalist</Badge>
                )}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold mb-1">{contestant.name}</h3>
                  <p className="text-sm text-white/80">{contestant.location} • Age {contestant.age}</p>
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">{contestant.bio}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild className="flex-1">
                    <Link to={`/contestants/${contestant.id}`}>View Profile</Link>
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Vote className="mr-2 h-4 w-4" />
                    Vote
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center text-muted-foreground">
            No contestants available yet in this category
          </CardContent>
        </Card>
      )}
    </div>
  );
}
