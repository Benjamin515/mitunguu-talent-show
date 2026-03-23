import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { mockNews } from '../data/mockData';

export default function NewsPage() {
  const featuredArticles = mockNews.filter(a => a.featured);
  const recentArticles = mockNews.filter(a => !a.featured);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl mb-4">News & Updates</h1>
        <p className="text-lg text-muted-foreground">
          Latest announcements, tips, and behind-the-scenes stories from Mitunguu Talent Show
        </p>
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl mb-6">Featured Stories</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredArticles.map(article => (
              <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                {article.imageUrl && (
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge>{article.category}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {article.publishDate.toLocaleDateString()}
                    </span>
                  </div>
                  <CardTitle className="text-2xl">{article.title}</CardTitle>
                  <CardDescription className="text-base">{article.excerpt}</CardDescription>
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
        </div>
      )}

      {/* Recent Articles */}
      <div>
        <h2 className="text-2xl mb-6">Recent Articles</h2>
        <div className="space-y-6">
          {recentArticles.map(article => (
            <Card key={article.id} className="hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row">
                {article.imageUrl && (
                  <div className="w-full md:w-64 h-48 md:h-auto overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{article.category}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {article.publishDate.toLocaleDateString()} • By {article.author}
                      </span>
                    </div>
                    <CardTitle>{article.title}</CardTitle>
                    <CardDescription>{article.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="link" asChild className="p-0">
                      <Link to={`/news/${article.id}`}>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
