import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Mic,
  Play,
  Pause,
  Square,
  Save,
  FastForward,
  Rewind,
  Volume2,
} from "lucide-react";

interface Recording {
  id: string;
  name: string;
  timestamp: Date;
  duration: number;
  notes: string;
  audioUrl?: string;
}

const EVPRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState([75]);
  const [playbackSpeed, setPlaybackSpeed] = useState([1]);
  const [filterLevel, setFilterLevel] = useState([50]);
  const [gainBoost, setGainBoost] = useState([30]);
  const [recordingName, setRecordingName] = useState("");
  const [recordingNotes, setRecordingNotes] = useState("");
  const [recordings, setRecordings] = useState<Recording[]>([
    {
      id: "1",
      name: "Basement EVP Session",
      timestamp: new Date(2023, 9, 31, 23, 45),
      duration: 183,
      notes:
        "Strange whispers at 1:45, possible response to question about name.",
    },
    {
      id: "2",
      name: "Attic Investigation",
      timestamp: new Date(2023, 10, 1, 2, 15),
      duration: 247,
      notes: "Knocking sounds at 2:30, temperature dropped significantly.",
    },
    {
      id: "3",
      name: "Master Bedroom",
      timestamp: new Date(2023, 10, 1, 3, 22),
      duration: 305,
      notes: 'Possible EVP saying "help me" at 4:12.',
    },
  ]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  // Simulate waveform animation
  useEffect(() => {
    if (isRecording && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let x = 0;

      const drawWaveform = () => {
        if (!ctx) return;
        ctx.fillStyle = "#020817";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ef4444";
        ctx.beginPath();

        const sliceWidth = canvas.width / 100;
        x = 0;

        for (let i = 0; i < 100; i++) {
          const v = Math.random() * 0.5 + 0.1; // Random amplitude
          const y = v * canvas.height;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }

          x += sliceWidth;
        }

        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();

        animationRef.current = requestAnimationFrame(drawWaveform);
      };

      drawWaveform();

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [isRecording]);

  // Update timer when recording
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setCurrentTime((prev) => prev + 1);
        setDuration((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording, isPaused]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
    setCurrentTime(0);
    setDuration(0);
  };

  const handlePauseRecording = () => {
    setIsPaused(true);
  };

  const handleResumeRecording = () => {
    setIsPaused(false);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
  };

  const handleSaveRecording = () => {
    const newRecording: Recording = {
      id: Date.now().toString(),
      name: recordingName || `Recording ${recordings.length + 1}`,
      timestamp: new Date(),
      duration,
      notes: recordingNotes,
    };

    setRecordings([newRecording, ...recordings]);
    setRecordingName("");
    setRecordingNotes("");
    setDuration(0);
    setCurrentTime(0);
  };

  const handlePlayRecording = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 text-white p-4 min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-paranormal-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-ghost-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <Card className="w-full max-w-6xl mx-auto glass-effect border-paranormal-700/50 paranormal-glow relative z-10">
        <CardHeader>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-paranormal-400 via-ghost-400 to-paranormal-400 bg-clip-text text-transparent">
            EVP Recorder
          </CardTitle>
          <CardDescription className="text-muted-foreground text-lg">
            Record, filter, and analyze Electronic Voice Phenomena
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="record" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="record">Record</TabsTrigger>
              <TabsTrigger value="library">Library</TabsTrigger>
            </TabsList>

            <TabsContent value="record" className="space-y-4">
              <div className="relative w-full h-48 bg-black rounded-md overflow-hidden">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full"
                  width={800}
                  height={200}
                />
                <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded">
                  {formatTime(currentTime)}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 justify-between items-center">
                <div className="flex gap-2">
                  {!isRecording ? (
                    <Button
                      onClick={handleStartRecording}
                      variant="destructive"
                      size="lg"
                      className="flex items-center gap-2"
                    >
                      <Mic className="h-5 w-5" />
                      Start Recording
                    </Button>
                  ) : (
                    <>
                      {isPaused ? (
                        <Button
                          onClick={handleResumeRecording}
                          variant="outline"
                          size="lg"
                          className="flex items-center gap-2"
                        >
                          <Play className="h-5 w-5" />
                          Resume
                        </Button>
                      ) : (
                        <Button
                          onClick={handlePauseRecording}
                          variant="outline"
                          size="lg"
                          className="flex items-center gap-2"
                        >
                          <Pause className="h-5 w-5" />
                          Pause
                        </Button>
                      )}
                      <Button
                        onClick={handleStopRecording}
                        variant="destructive"
                        size="lg"
                        className="flex items-center gap-2"
                      >
                        <Square className="h-5 w-5" />
                        Stop
                      </Button>
                    </>
                  )}
                </div>

                {!isRecording && duration > 0 && (
                  <Button
                    onClick={handleSaveRecording}
                    variant="secondary"
                    size="lg"
                    className="flex items-center gap-2"
                  >
                    <Save className="h-5 w-5" />
                    Save Recording
                  </Button>
                )}
              </div>

              {!isRecording && duration > 0 && (
                <div className="space-y-4 mt-4 border rounded-md p-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="recording-name"
                      className="text-sm font-medium"
                    >
                      Recording Name
                    </label>
                    <Input
                      id="recording-name"
                      value={recordingName}
                      onChange={(e) => setRecordingName(e.target.value)}
                      placeholder="Enter a name for this recording"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="recording-notes"
                      className="text-sm font-medium"
                    >
                      Notes
                    </label>
                    <Textarea
                      id="recording-notes"
                      value={recordingNotes}
                      onChange={(e) => setRecordingNotes(e.target.value)}
                      placeholder="Add notes about this recording (timestamps, observations, etc.)"
                      rows={4}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Recording Settings</h3>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm">Noise Filter</label>
                      <span className="text-xs text-muted-foreground">
                        {filterLevel}%
                      </span>
                    </div>
                    <Slider
                      value={filterLevel}
                      onValueChange={setFilterLevel}
                      min={0}
                      max={100}
                      step={1}
                      disabled={isRecording}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm">Gain Boost</label>
                      <span className="text-xs text-muted-foreground">
                        {gainBoost}%
                      </span>
                    </div>
                    <Slider
                      value={gainBoost}
                      onValueChange={setGainBoost}
                      min={0}
                      max={100}
                      step={1}
                      disabled={isRecording}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Playback Controls</h3>

                  <div className="flex items-center justify-center gap-4 mb-4">
                    <Button variant="outline" size="icon" disabled={!duration}>
                      <Rewind className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={isPlaying ? "outline" : "default"}
                      size="icon"
                      onClick={handlePlayRecording}
                      disabled={!duration}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>
                    <Button variant="outline" size="icon" disabled={!duration}>
                      <FastForward className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm">Volume</label>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Volume2 className="h-3 w-3" />
                        {volume}%
                      </span>
                    </div>
                    <Slider
                      value={volume}
                      onValueChange={setVolume}
                      min={0}
                      max={100}
                      step={1}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm">Playback Speed</label>
                      <span className="text-xs text-muted-foreground">
                        {playbackSpeed}x
                      </span>
                    </div>
                    <Slider
                      value={playbackSpeed}
                      onValueChange={setPlaybackSpeed}
                      min={0.5}
                      max={2}
                      step={0.1}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="library" className="space-y-4">
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-4">
                  {recordings.map((recording) => (
                    <Card key={recording.id} className="bg-card/50">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">
                              {recording.name}
                            </CardTitle>
                            <CardDescription>
                              {recording.timestamp.toLocaleString()} •{" "}
                              {formatTime(recording.duration)}
                            </CardDescription>
                          </div>
                          <Badge variant="outline">EVP</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <p className="text-sm text-muted-foreground">
                          {recording.notes}
                        </p>
                      </CardContent>
                      <CardFooter className="pt-0">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Play className="h-3 w-3 mr-1" />
                            Play
                          </Button>
                          <Button variant="outline" size="sm">
                            <Save className="h-3 w-3 mr-1" />
                            Export
                          </Button>
                        </div>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default EVPRecorder;
