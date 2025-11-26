import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Mic, AlertTriangle, Settings, Save, BarChart3 } from "lucide-react";

interface EMFReading {
  timestamp: Date;
  value: number;
  isAnomaly: boolean;
}

const EMFDetector = ({ sensitivity = 5, autoLog = true }) => {
  const [emfValue, setEmfValue] = useState<number>(0);
  const [sensitivityLevel, setSensitivityLevel] = useState<number>(sensitivity);
  const [isLogging, setIsLogging] = useState<boolean>(autoLog);
  const [readings, setReadings] = useState<EMFReading[]>([]);
  const [alertThreshold, setAlertThreshold] = useState<number>(70);
  const [isAnomalyDetected, setIsAnomalyDetected] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("gauge");

  // Simulate EMF readings
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random EMF value with occasional spikes
      const baseValue = Math.random() * 40;
      const spike = Math.random() > 0.9 ? Math.random() * 60 : 0;
      const newValue = Math.min(100, baseValue + spike);

      setEmfValue(newValue);

      // Check if this is an anomaly
      const isAnomaly = newValue > alertThreshold;
      if (isAnomaly) {
        setIsAnomalyDetected(true);
        setTimeout(() => setIsAnomalyDetected(false), 3000);
      }

      // Log reading if logging is enabled
      if (isLogging) {
        const newReading: EMFReading = {
          timestamp: new Date(),
          value: newValue,
          isAnomaly,
        };

        setReadings((prev) => [...prev.slice(-50), newReading]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [alertThreshold, isLogging]);

  // Get color based on EMF value
  const getEmfColor = (value: number) => {
    if (value < 30) return "bg-green-500";
    if (value < 60) return "bg-yellow-500";
    if (value < 80) return "bg-orange-500";
    return "bg-red-500";
  };

  // Format timestamp
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 text-white p-4 min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-ghost-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <Card className="glass-effect border-ghost-700/50 glow-effect relative z-10">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-ghost-400 via-emerald-400 to-ghost-400 bg-clip-text text-transparent">
              EMF Detector
            </CardTitle>
            {isAnomalyDetected && (
              <Badge
                variant="destructive"
                className="animate-pulse flex items-center gap-1"
              >
                <AlertTriangle size={14} />
                Anomaly Detected
              </Badge>
            )}
          </div>
          <CardDescription className="text-muted-foreground text-lg">
            Real-time electromagnetic field monitoring
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 bg-gray-700">
              <TabsTrigger value="gauge">Gauge View</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="gauge" className="mt-4">
              <div className="flex flex-col items-center">
                {/* EMF Gauge */}
                <div className="relative w-64 h-64 rounded-full border-8 border-gray-700 bg-gray-900 flex items-center justify-center mb-6">
                  <div
                    className={`absolute w-2 h-32 bg-white origin-bottom transform -translate-x-1/2 left-1/2 -rotate-90 transition-transform duration-500`}
                    style={{
                      transform: `rotate(${(emfValue / 100) * 180 - 90}deg) translateX(-50%)`,
                    }}
                  />
                  <div className="text-4xl font-bold">
                    {Math.round(emfValue)}
                  </div>
                  <div className="absolute bottom-12 text-sm">μT</div>

                  {/* Gauge markings */}
                  <div className="absolute inset-0 w-full h-full">
                    {[0, 20, 40, 60, 80, 100].map((mark) => (
                      <div
                        key={mark}
                        className="absolute w-4 h-1 bg-white"
                        style={{
                          left: "50%",
                          top: "0",
                          transform: `rotate(${(mark / 100) * 180 - 90}deg) translateY(-28px)`,
                          transformOrigin: "center 32px",
                        }}
                      />
                    ))}
                  </div>

                  {/* Colored arc segments */}
                  <svg
                    className="absolute inset-0 w-full h-full -rotate-90"
                    viewBox="0 0 100 100"
                  >
                    <path
                      d="M 50,50 m 0,-45 a 45,45 0 0,1 45,45"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="8"
                    />
                    <path
                      d="M 50,50 m 0,-45 a 45,45 0 0,1 22.5,6"
                      fill="none"
                      stroke="#eab308"
                      strokeWidth="8"
                    />
                    <path
                      d="M 50,50 m 22.5,-39 a 45,45 0 0,1 22.5,39"
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="8"
                    />
                    <path
                      d="M 50,50 m 45,0 a 45,45 0 0,1 -45,45"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="8"
                    />
                  </svg>
                </div>

                {/* Alert indicator */}
                <div className={`w-full h-4 mb-6 rounded-full overflow-hidden`}>
                  <div
                    className={`h-full transition-all duration-300 ${getEmfColor(emfValue)}`}
                    style={{ width: `${emfValue}%` }}
                  />
                </div>

                {/* Controls */}
                <div className="w-full space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="sensitivity" className="text-sm">
                        Sensitivity
                      </Label>
                      <span className="text-sm">{sensitivityLevel}</span>
                    </div>
                    <Slider
                      id="sensitivity"
                      min={1}
                      max={10}
                      step={1}
                      value={[sensitivityLevel]}
                      onValueChange={(value) => setSensitivityLevel(value[0])}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="threshold" className="text-sm">
                        Alert Threshold
                      </Label>
                      <span className="text-sm">{alertThreshold}%</span>
                    </div>
                    <Slider
                      id="threshold"
                      min={10}
                      max={90}
                      step={5}
                      value={[alertThreshold]}
                      onValueChange={(value) => setAlertThreshold(value[0])}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="auto-log"
                      checked={isLogging}
                      onCheckedChange={setIsLogging}
                    />
                    <Label htmlFor="auto-log">Auto-log readings</Label>
                  </div>

                  <div className="flex justify-between gap-2">
                    <Button variant="outline" className="w-full">
                      <Settings className="mr-2 h-4 w-4" />
                      Calibrate
                    </Button>
                    <Button className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Save Reading
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Reading History</h3>
                  <Button variant="outline" size="sm">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    View Graph
                  </Button>
                </div>

                {/* History chart - simplified visualization */}
                <div className="h-40 w-full bg-gray-900 rounded-md p-2 flex items-end gap-1">
                  {readings.map((reading, index) => (
                    <div
                      key={index}
                      className="flex-1 transition-all duration-300"
                      style={{ height: `${reading.value}%` }}
                    >
                      <div
                        className={`w-full h-full ${reading.isAnomaly ? "bg-red-500" : getEmfColor(reading.value)}`}
                      />
                    </div>
                  ))}
                </div>

                {/* Readings log */}
                <div className="max-h-64 overflow-y-auto bg-gray-900 rounded-md">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="p-2 text-left">Time</th>
                        <th className="p-2 text-left">Reading</th>
                        <th className="p-2 text-left">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {readings
                        .slice()
                        .reverse()
                        .map((reading, index) => (
                          <tr key={index} className="border-b border-gray-800">
                            <td className="p-2">
                              {formatTime(reading.timestamp)}
                            </td>
                            <td className="p-2">
                              {reading.value.toFixed(2)} μT
                            </td>
                            <td className="p-2">
                              {reading.isAnomaly ? (
                                <Badge variant="destructive">Anomaly</Badge>
                              ) : (
                                <Badge variant="secondary">Normal</Badge>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default EMFDetector;
