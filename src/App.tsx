import './App.css'
import { Trophy, Calendar, Users, TrendingUp, Star, Award, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function App() {

  const matches = [
    { id: 1, home: 'Manchester United', away: 'Liverpool', time: '15:00', date: 'Today', score: '2-1', status: 'Live' },
    { id: 2, home: 'Barcelona', away: 'Real Madrid', time: '18:30', date: 'Today', score: '1-1', status: 'Live' },
    { id: 3, home: 'Bayern Munich', away: 'Dortmund', time: '20:00', date: 'Tomorrow', score: '-', status: 'Upcoming' },
    { id: 4, home: 'PSG', away: 'Marseille', time: '21:00', date: 'Tomorrow', score: '-', status: 'Upcoming' },
  ]

  const standings = [
    { position: 1, team: 'Manchester City', played: 15, won: 12, drawn: 2, lost: 1, points: 38 },
    { position: 2, team: 'Arsenal', played: 15, won: 11, drawn: 3, lost: 1, points: 36 },
    { position: 3, team: 'Liverpool', played: 15, won: 10, drawn: 4, lost: 1, points: 34 },
    { position: 4, team: 'Aston Villa', played: 15, won: 10, drawn: 2, lost: 3, points: 32 },
    { position: 5, team: 'Tottenham', played: 15, won: 9, drawn: 3, lost: 3, points: 30 },
  ]

  const news = [
    { id: 1, title: 'Transfer Window: Top Deals Expected', date: '2 hours ago', category: 'Transfers' },
    { id: 2, title: 'Champions League Quarter-Finals Draw', date: '5 hours ago', category: 'Champions League' },
    { id: 3, title: 'Player of the Month Announced', date: '1 day ago', category: 'Awards' },
    { id: 4, title: 'Injury Update: Key Players Return', date: '1 day ago', category: 'News' },
  ]

  const topScorers = [
    { name: 'Erling Haaland', team: 'Manchester City', goals: 18, assists: 5 },
    { name: 'Harry Kane', team: 'Bayern Munich', goals: 16, assists: 7 },
    { name: 'Kylian Mbappé', team: 'PSG', goals: 15, assists: 8 },
    { name: 'Mohamed Salah', team: 'Liverpool', goals: 14, assists: 6 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/stadium.jpg" 
            alt="Football stadium with bright lights and crowd"
            className="w-full h-full object-cover opacity-40"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/1920x1080/png'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900"></div>
        </div>
        
        <nav className="relative z-10 flex items-center justify-between px-8 py-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-8 h-8 text-emerald-400" />
            <span className="text-2xl font-bold text-white">FootballHub</span>
          </div>
          <div className="hidden md:flex gap-6">
            <Button variant="ghost" className="text-white hover:text-emerald-400">Matches</Button>
            <Button variant="ghost" className="text-white hover:text-emerald-400">Standings</Button>
            <Button variant="ghost" className="text-white hover:text-emerald-400">News</Button>
            <Button variant="ghost" className="text-white hover:text-emerald-400">Players</Button>
          </div>
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">Sign In</Button>
        </nav>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 mt-[-100px]">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
            The Beautiful Game
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl">
            Your ultimate destination for live scores, standings, and football news from around the world
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8">
              View Live Matches
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 text-lg px-8">
              Explore Leagues
            </Button>
          </div>
        </div>
      </div>

      {/* Live Matches Section */}
      <div className="relative z-20 px-4 md:px-8 py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Clock className="w-8 h-8 text-emerald-400" />
            <h2 className="text-4xl font-bold text-white">Live & Upcoming Matches</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matches.map((match) => (
              <Card key={match.id} className="bg-slate-800 border-slate-700 hover:border-emerald-500 transition-all">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardDescription className="text-slate-400">{match.date}</CardDescription>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      match.status === 'Live' 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'bg-slate-700 text-slate-300'
                    }`}>
                      {match.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-right">
                      <p className="text-xl font-semibold text-white">{match.home}</p>
                    </div>
                    <div className="px-6">
                      <p className="text-3xl font-bold text-emerald-400">{match.score}</p>
                      <p className="text-sm text-slate-400 text-center">{match.time}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-xl font-semibold text-white">{match.away}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* League Standings Section */}
      <div className="px-4 md:px-8 py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            <h2 className="text-4xl font-bold text-white">League Standings</h2>
          </div>
          
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Premier League 2023/24</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Pos</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Team</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-semibold">P</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-semibold">W</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-semibold">D</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-semibold">L</th>
                      <th className="text-center py-3 px-4 text-slate-400 font-semibold">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standings.map((team) => (
                      <tr key={team.position} className="border-b border-slate-800 hover:bg-slate-800 transition-colors">
                        <td className="py-4 px-4">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                            team.position <= 4 ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'
                          }`}>
                            {team.position}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-white font-semibold">{team.team}</td>
                        <td className="py-4 px-4 text-center text-slate-300">{team.played}</td>
                        <td className="py-4 px-4 text-center text-slate-300">{team.won}</td>
                        <td className="py-4 px-4 text-center text-slate-300">{team.drawn}</td>
                        <td className="py-4 px-4 text-center text-slate-300">{team.lost}</td>
                        <td className="py-4 px-4 text-center font-bold text-emerald-400">{team.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Top Scorers Section */}
      <div className="px-4 md:px-8 py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-8 h-8 text-emerald-400" />
            <h2 className="text-4xl font-bold text-white">Top Scorers</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topScorers.map((player, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 hover:border-emerald-500 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-lg">{player.name}</CardTitle>
                      <CardDescription className="text-slate-400">{player.team}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-3xl font-bold text-emerald-400">{player.goals}</p>
                      <p className="text-sm text-slate-400">Goals</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-300">{player.assists}</p>
                      <p className="text-sm text-slate-400">Assists</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* News Section */}
      <div className="px-4 md:px-8 py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="w-8 h-8 text-emerald-400" />
            <h2 className="text-4xl font-bold text-white">Latest News</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((article) => (
              <Card key={article.id} className="bg-slate-900 border-slate-700 hover:border-emerald-500 transition-all cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-full">
                      {article.category}
                    </span>
                    <span className="text-sm text-slate-400">{article.date}</span>
                  </div>
                  <CardTitle className="text-white text-xl hover:text-emerald-400 transition-colors">
                    {article.title}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Images Gallery */}
      <div className="px-4 md:px-8 py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Users className="w-8 h-8 text-emerald-400" />
            <h2 className="text-4xl font-bold text-white">Gallery</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <img 
                src="/images/football2.jpg" 
                alt="Football on grass field"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/png'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
              <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">Match Day</p>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <img 
                src="/images/football3.jpg" 
                alt="Football players in action during match"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/png'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
              <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">Action Shots</p>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <img 
                src="/images/player.jpg" 
                alt="Football player celebrating goal"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/png'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
              <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">Star Players</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 px-4 md:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-emerald-400" />
                <span className="text-xl font-bold text-white">FootballHub</span>
              </div>
              <p className="text-slate-400">Your ultimate football companion for live scores and news.</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Live Matches</a></li>
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Standings</a></li>
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">News</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Leagues</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Premier League</a></li>
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">La Liga</a></li>
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Champions League</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Twitter</a></li>
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Instagram</a></li>
                <li><a href="#" className="text-slate-400 hover:text-emerald-400">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400">© 2024 FootballHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
