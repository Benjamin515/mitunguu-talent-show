import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockContestants } from '../data/mockData';
import { getAllCategories } from '../data/categories';

export default function ContestantsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const categories = getAllCategories();

  const filteredContestants = mockContestants.filter(contestant => {
    const matchesSearch = contestant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contestant.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || contestant.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || contestant.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <h1 className="text-4xl mb-4">Contestants Directory</h1>
        <p className="text-lg text-muted-foreground">
          Meet all the talented individuals competing in Mitunguu Talent Show 2026
        </p>
      </div>

      {/* Filters */}
      <div className="bg-slate-50 rounded-lg p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger>
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="finalist">Finalists</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="winner">Winners</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredContestants.length} of {mockContestants.length} contestants
          </p>
          {(searchTerm || selectedCategory !== 'all' || selectedStatus !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedStatus('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Contestants Grid */}
      {filteredContestants.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredContestants.map(contestant => (
            <Card key={contestant.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={contestant.photoUrl}
                  alt={contestant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute top-3 right-3">
                  {contestant.status === 'finalist' && (
                    <Badge className="bg-yellow-500">Finalist</Badge>
                  )}
                  {contestant.status === 'winner' && (
                    <Badge className="bg-green-500">Winner</Badge>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold mb-1">{contestant.name}</h3>
                  <p className="text-sm text-white/80">{contestant.location} • Age {contestant.age}</p>
                </div>
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-3">
                  {categories.find(c => c.id === contestant.category)?.name}
                </Badge>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {contestant.bio}
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to={`/contestants/${contestant.id}`}>
                    View Profile
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Filter className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg text-muted-foreground">No contestants found matching your criteria</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedStatus('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
