import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Mic,
  Radio,
  Compass,
  Camera,
  ClipboardList,
  Settings,
  Moon,
  Zap,
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 text-white p-4 flex flex-col relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-ghost-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-paranormal-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-float" />
      </div>

      {/* Header */}
      <header className="flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Moon className="h-8 w-8 text-ghost-400 animate-pulse-glow" />
            <div className="absolute inset-0 h-8 w-8 bg-ghost-400/20 rounded-full blur-md" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-ghost-400 via-paranormal-400 to-ghost-400 bg-clip-text text-transparent">
              Ghost Hunter Pro
            </h1>
            <p className="text-xs text-muted-foreground">
              Paranormal Investigation Suite
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="glass-effect hover:glow-effect transition-all duration-300"
        >
          <Settings className="h-6 w-6" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        <Tabs defaultValue="tools" className="w-full">
          <TabsList className="grid w-full grid-cols-2 glass-effect mb-8 h-12">
            <TabsTrigger
              value="tools"
              className="text-lg py-3 data-[state=active]:bg-ghost-600/20 data-[state=active]:text-ghost-300"
            >
              <Zap className="h-4 w-4 mr-2" />
              Tools
            </TabsTrigger>
            <TabsTrigger
              value="sessions"
              className="text-lg py-3 data-[state=active]:bg-ghost-600/20 data-[state=active]:text-ghost-300"
            >
              <ClipboardList className="h-4 w-4 mr-2" />
              Sessions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tools" className="space-y-6">
            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* EMF Detector */}
              <Link to="/emf-detector" className="group">
                <Card className="glass-effect border-ghost-700/50 hover:border-ghost-500/50 hover:glow-effect transition-all duration-300 cursor-pointer h-48 group-hover:scale-105">
                  <CardContent className="flex flex-col items-center justify-center h-full p-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-ghost-600/10 to-transparent rounded-lg" />
                    <Compass className="h-16 w-16 text-ghost-400 mb-4 group-hover:animate-pulse-glow transition-all duration-300" />
                    <h2 className="text-xl font-semibold mb-2">EMF Detector</h2>
                    <p className="text-muted-foreground text-sm text-center">
                      Detect electromagnetic field anomalies
                    </p>
                  </CardContent>
                </Card>
              </Link>

              {/* EVP Recorder */}
              <Link to="/evp-recorder" className="group">
                <Card className="glass-effect border-paranormal-700/50 hover:border-paranormal-500/50 hover:paranormal-glow transition-all duration-300 cursor-pointer h-48 group-hover:scale-105">
                  <CardContent className="flex flex-col items-center justify-center h-full p-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-paranormal-600/10 to-transparent rounded-lg" />
                    <Mic className="h-16 w-16 text-paranormal-400 mb-4 group-hover:animate-pulse-glow transition-all duration-300" />
                    <h2 className="text-xl font-semibold mb-2">EVP Recorder</h2>
                    <p className="text-muted-foreground text-sm text-center">
                      Capture electronic voice phenomena
                    </p>
                  </CardContent>
                </Card>
              </Link>

              {/* Spirit Box */}
              <Link to="/ghost-hunting-tools" className="group">
                <Card className="glass-effect border-purple-700/50 hover:border-purple-500/50 hover:glow-effect transition-all duration-300 cursor-pointer h-48 group-hover:scale-105">
                  <CardContent className="flex flex-col items-center justify-center h-full p-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent rounded-lg" />
                    <Radio className="h-16 w-16 text-purple-400 mb-4 group-hover:animate-pulse-glow transition-all duration-300" />
                    <h2 className="text-xl font-semibold mb-2">Spirit Box</h2>
                    <p className="text-muted-foreground text-sm text-center">
                      Scan frequencies for spirit communication
                    </p>
                  </CardContent>
                </Card>
              </Link>

              {/* Camera Tools */}
              <Link to="/ghost-hunting-tools" className="group">
                <Card className="glass-effect border-emerald-700/50 hover:border-emerald-500/50 hover:glow-effect transition-all duration-300 cursor-pointer h-48 group-hover:scale-105">
                  <CardContent className="flex flex-col items-center justify-center h-full p-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-transparent rounded-lg" />
                    <Camera className="h-16 w-16 text-emerald-400 mb-4 group-hover:animate-pulse-glow transition-all duration-300" />
                    <h2 className="text-xl font-semibold mb-2">Camera Tools</h2>
                    <p className="text-muted-foreground text-sm text-center">
                      Capture visual paranormal evidence
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>

            {/* Quick Actions */}
            <Card className="glass-effect border-ghost-700/50 glow-effect">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium mb-4 text-ghost-300">
                  Quick Actions
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    className="glass-effect border-ghost-600/50 hover:border-ghost-400 hover:glow-effect transition-all duration-300"
                  >
                    <Mic className="h-4 w-4 mr-2" /> Start EVP Session
                  </Button>
                  <Button
                    variant="outline"
                    className="glass-effect border-paranormal-600/50 hover:border-paranormal-400 hover:paranormal-glow transition-all duration-300"
                  >
                    <Compass className="h-4 w-4 mr-2" /> EMF Baseline
                  </Button>
                  <Button
                    variant="outline"
                    className="glass-effect border-emerald-600/50 hover:border-emerald-400 hover:glow-effect transition-all duration-300"
                  >
                    <Camera className="h-4 w-4 mr-2" /> Night Vision
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <Link to="/session-logs" className="group">
              <Card className="glass-effect border-ghost-700/50 hover:border-ghost-500/50 hover:glow-effect transition-all duration-300 cursor-pointer group-hover:scale-[1.02]">
                <CardContent className="flex items-center p-6">
                  <div className="relative mr-4">
                    <ClipboardList className="h-12 w-12 text-ghost-400 group-hover:animate-pulse-glow transition-all duration-300" />
                    <div className="absolute inset-0 h-12 w-12 bg-ghost-400/20 rounded-full blur-md group-hover:bg-ghost-400/30" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium mb-1">
                      Investigation Logs
                    </h3>
                    <p className="text-muted-foreground">
                      View and analyze your paranormal session data
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Recent Sessions */}
            <Card className="glass-effect border-ghost-700/50">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium mb-4 text-ghost-300">
                  Recent Sessions
                </h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((session) => (
                    <Card
                      key={session}
                      className="glass-effect border-muted/20 hover:border-ghost-600/50 hover:glow-effect transition-all duration-300"
                    >
                      <CardContent className="p-4 flex justify-between items-center">
                        <div>
                          <h4 className="font-medium text-ghost-200">
                            Investigation #{session}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Today, 8:30 PM • 45 min • 12 anomalies detected
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="hover:bg-ghost-600/20"
                        >
                          View
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-8 text-center text-muted-foreground text-sm relative z-10">
        <div className="glass-effect rounded-lg p-4 border border-ghost-800/30">
          <p className="font-medium text-ghost-300">Ghost Hunter Pro v2.0</p>
          <p className="text-xs mt-1">
            ⚠️ Use with caution. Not responsible for supernatural encounters.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
