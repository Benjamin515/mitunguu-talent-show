import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { getAllCategories, getMainCategories, getSupportingCategories } from '../data/categories';
import { mockContestants } from '../data/mockData';

export default function CategoriesPage() {
  const allCategories = getAllCategories();
  const mainCategories = getMainCategories();
  const supportingCategories = getSupportingCategories();

  const getContestantCount = (categoryId: string) => {
    return mockContestants.filter(c => c.category === categoryId).length;
  };

  const CategoryCard = ({ category }: { category: any }) => (
    <Card className="hover:shadow-lg transition-shadow group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CardTitle>{category.name}</CardTitle>
              {category.isMainCategory && (
                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">Main</Badge>
              )}
            </div>
            <CardDescription>{category.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {category.ageRequirement && (
            <div className="flex items-center text-sm text-muted-foreground">
              <span className="font-medium mr-2">Age Requirement:</span>
              <span>{category.ageRequirement}</span>
            </div>
          )}
          
          {category.requiresParentalConsent && (
            <Badge variant="outline" className="bg-amber-50">Requires Parental Consent</Badge>
          )}

          <div className="border-t pt-4">
            <p className="text-sm font-medium mb-2">Scoring Criteria:</p>
            <div className="space-y-1">
              {category.scoringCriteria.map((criteria: any, index: number) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{criteria.component}</span>
                  <span className="font-medium">{criteria.weight}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4">
            <span className="text-sm text-muted-foreground">
              {getContestantCount(category.id)} {getContestantCount(category.id) === 1 ? 'contestant' : 'contestants'}
            </span>
            <Button asChild>
              <Link to={`/categories/${category.id}`}>
                View Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl mb-4">Talent Categories</h1>
        <p className="text-lg text-muted-foreground">
          Explore our diverse range of talent categories. Each category is independently evaluated 
          with specific scoring criteria tailored to highlight the unique skills and creativity of our contestants.
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-8">
        <TabsList>
          <TabsTrigger value="all">All Categories ({allCategories.length})</TabsTrigger>
          <TabsTrigger value="main">Main Categories ({mainCategories.length})</TabsTrigger>
          <TabsTrigger value="supporting">Supporting Categories ({supportingCategories.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-8">
          {/* Main Categories Section */}
          <div>
            <h2 className="text-2xl mb-4">Main Categories</h2>
            <p className="text-muted-foreground mb-6">
              The crown jewels of Mitunguu Talent Show - Mister & Miss Mitunguu
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {mainCategories.map(category => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>

          {/* Supporting Categories */}
          <div>
            <h2 className="text-2xl mb-4">Supporting Categories</h2>
            <p className="text-muted-foreground mb-6">
              Showcasing diverse talents from music to technology
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supportingCategories.map(category => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="main">
          <div className="grid md:grid-cols-2 gap-6">
            {mainCategories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="supporting">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportingCategories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Call to Action */}
      <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl md:text-3xl mb-4">Ready to Compete?</h2>
        <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
          Choose your category and submit your talent. Show Meru County what you're made of!
        </p>
        <Button size="lg" asChild className="bg-white text-purple-700 hover:bg-white/90">
          <Link to="/submit">Submit Your Talent</Link>
        </Button>
      </div>
    </div>
  );
}
