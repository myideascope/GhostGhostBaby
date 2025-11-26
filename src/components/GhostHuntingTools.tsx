import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Mic,
  Radio,
  Camera,
  Zap,
  Wand2,
  Volume2,
  Play,
  Pause,
  SkipForward,
} from "lucide-react";

interface GhostHuntingToolsProps {
  onCapture?: (data: any) => void;
  onSave?: (data: any) => void;
}

const GhostHuntingTools = ({
  onCapture = () => {},
  onSave = () => {},
}: GhostHuntingToolsProps) => {
  const [activeTab, setActiveTab] = useState("spirit-box");
  const [isRunning, setIsRunning] = useState(false);
  const [sweepRate, setSweepRate] = useState(50);
  const [noiseType, setNoiseType] = useState("white");
  const [cameraMode, setCameraMode] = useState("night-vision");

  // Spirit Box controls
  const toggleSpiritBox = () => {
    setIsRunning(!isRunning);
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 text-white p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-paranormal-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <Card className="glass-effect border-purple-700/50 glow-effect text-white relative z-10">
        <CardHeader>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-paranormal-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
            {activeTab === "spirit-box" ? (
              <Radio className="text-purple-400 animate-pulse-glow" />
            ) : (
              <Camera className="text-paranormal-400 animate-pulse-glow" />
            )}
            Ghost Hunting Tools
          </CardTitle>
          <CardDescription className="text-muted-foreground text-lg">
            Advanced tools for paranormal investigation
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs
            defaultValue="spirit-box"
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-2 mb-4 bg-gray-800">
              <TabsTrigger
                value="spirit-box"
                className="data-[state=active]:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  <Radio size={16} />
                  <span>Spirit Box</span>
                </div>
              </TabsTrigger>
              <TabsTrigger
                value="camera-tools"
                className="data-[state=active]:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  <Camera size={16} />
                  <span>Camera Tools</span>
                </div>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="spirit-box" className="space-y-4">
              <div className="flex justify-center mb-6">
                <div className="w-64 h-64 rounded-full bg-gray-800 border-4 border-purple-600 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full flex items-center justify-center">
                    {isRunning && (
                      <div className="animate-pulse flex flex-col items-center">
                        <Zap size={40} className="text-purple-400 mb-2" />
                        <div className="text-xs text-purple-300">
                          Scanning frequencies...
                        </div>
                      </div>
                    )}
                    {!isRunning && (
                      <div className="flex flex-col items-center">
                        <Radio size={40} className="text-gray-500 mb-2" />
                        <div className="text-xs text-gray-500">Ready</div>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-4 w-full text-center">
                    {isRunning && (
                      <div className="text-sm font-mono text-purple-300 animate-pulse">
                        {Math.floor(Math.random() * 1000) / 10} MHz
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="sweep-rate">Sweep Rate</Label>
                    <span className="text-sm text-gray-400">{sweepRate}ms</span>
                  </div>
                  <Slider
                    id="sweep-rate"
                    min={10}
                    max={500}
                    step={10}
                    value={[sweepRate]}
                    onValueChange={(value) => setSweepRate(value[0])}
                    disabled={isRunning}
                    className="cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Noise Type</Label>
                  <RadioGroup
                    value={noiseType}
                    onValueChange={setNoiseType}
                    className="flex space-x-4"
                    disabled={isRunning}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="white" id="white" />
                      <Label htmlFor="white">White</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pink" id="pink" />
                      <Label htmlFor="pink">Pink</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="brown" id="brown" />
                      <Label htmlFor="brown">Brown</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="random-words" disabled={isRunning} />
                  <Label htmlFor="random-words">
                    Enable random word generation
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="log-responses" disabled={isRunning} />
                  <Label htmlFor="log-responses">
                    Automatically log responses
                  </Label>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="camera-tools" className="space-y-4">
              <div className="aspect-video bg-gray-800 rounded-md overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Camera size={48} className="mx-auto mb-2 text-blue-400" />
                    <p className="text-gray-400">
                      Camera preview unavailable in simulator
                    </p>
                  </div>
                </div>
                {cameraMode === "night-vision" && (
                  <div className="absolute inset-0 bg-green-900 bg-opacity-20 mix-blend-screen"></div>
                )}
                {cameraMode === "thermal" && (
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-blue-600 bg-opacity-30 mix-blend-color"></div>
                )}
                {cameraMode === "motion" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="border-2 border-yellow-400 border-dashed w-32 h-32 rounded-md animate-pulse"></div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="camera-mode">Camera Mode</Label>
                  <Select value={cameraMode} onValueChange={setCameraMode}>
                    <SelectTrigger className="bg-gray-800 border-gray-700">
                      <SelectValue placeholder="Select mode" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="night-vision">Night Vision</SelectItem>
                      <SelectItem value="thermal">
                        Thermal Simulation
                      </SelectItem>
                      <SelectItem value="motion">Motion Detection</SelectItem>
                      <SelectItem value="long-exposure">
                        Long Exposure
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sensitivity" className="mb-2 block">
                      Sensitivity
                    </Label>
                    <Slider
                      id="sensitivity"
                      min={1}
                      max={10}
                      step={1}
                      defaultValue={[5]}
                      className="cursor-pointer"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contrast" className="mb-2 block">
                      Contrast
                    </Label>
                    <Slider
                      id="contrast"
                      min={1}
                      max={10}
                      step={1}
                      defaultValue={[5]}
                      className="cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="auto-capture" />
                  <Label htmlFor="auto-capture">
                    Auto-capture on anomaly detection
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="timestamp" defaultChecked />
                  <Label htmlFor="timestamp">Add timestamp to captures</Label>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>

        <CardFooter className="flex justify-between border-t border-gray-800 pt-4">
          {activeTab === "spirit-box" ? (
            <div className="flex w-full justify-between">
              <Button
                variant="outline"
                onClick={() =>
                  onSave({
                    type: "spirit-box",
                    settings: { sweepRate, noiseType },
                  })
                }
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
              >
                Save Settings
              </Button>
              <Button
                variant={isRunning ? "destructive" : "default"}
                onClick={toggleSpiritBox}
                className={
                  isRunning
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-purple-600 hover:bg-purple-700"
                }
              >
                {isRunning ? (
                  <>
                    <Pause className="mr-2 h-4 w-4" />
                    Stop Scanning
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Start Spirit Box
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="flex w-full justify-between">
              <Button
                variant="outline"
                onClick={() =>
                  onSave({ type: "camera", settings: { mode: cameraMode } })
                }
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
              >
                Save Settings
              </Button>
              <div className="space-x-2">
                <Button
                  variant="outline"
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  <Wand2 className="mr-2 h-4 w-4" />
                  Apply Filter
                </Button>
                <Button
                  onClick={() =>
                    onCapture({
                      type: "camera",
                      mode: cameraMode,
                      timestamp: new Date(),
                    })
                  }
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Camera className="mr-2 h-4 w-4" />
                  Capture
                </Button>
              </div>
            </div>
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default GhostHuntingTools;
