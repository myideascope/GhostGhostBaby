import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Download, Filter, Search } from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: Date;
  type: "EVP" | "EMF" | "Photo" | "Video";
  value?: string | number;
  notes?: string;
  thumbnailUrl?: string;
  fileUrl?: string;
}

interface SessionLogsProps {
  sessions?: {
    id: string;
    name: string;
    date: Date;
    location?: string;
    logs: LogEntry[];
  }[];
}

const SessionLogs = ({ sessions = [] }: SessionLogsProps) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  // Default sessions data if none provided
  const defaultSessions = [
    {
      id: "1",
      name: "Abandoned Hospital Investigation",
      date: new Date("2023-10-31"),
      location: "St. Mary's Hospital",
      logs: [
        {
          id: "101",
          timestamp: new Date("2023-10-31T20:15:00"),
          type: "EMF",
          value: 4.2,
          notes: "Spike near east corridor",
        },
        {
          id: "102",
          timestamp: new Date("2023-10-31T20:45:00"),
          type: "EVP",
          notes: "Strange whisper recorded",
          fileUrl: "#",
        },
        {
          id: "103",
          timestamp: new Date("2023-10-31T21:30:00"),
          type: "Photo",
          notes: "Possible orb sighting",
          thumbnailUrl:
            "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=300&q=80",
        },
      ],
    },
    {
      id: "2",
      name: "Victorian Mansion",
      date: new Date("2023-11-15"),
      location: "Hillcrest Estate",
      logs: [
        {
          id: "201",
          timestamp: new Date("2023-11-15T22:10:00"),
          type: "EMF",
          value: 3.7,
          notes: "Consistent reading in master bedroom",
        },
        {
          id: "202",
          timestamp: new Date("2023-11-15T23:05:00"),
          type: "Video",
          notes: "Shadow movement captured",
          thumbnailUrl:
            "https://images.unsplash.com/photo-1572883454114-1cf0031ede2a?w=300&q=80",
        },
      ],
    },
  ];

  const sessionsData = sessions.length > 0 ? sessions : defaultSessions;
  const currentSession = selectedSession
    ? sessionsData.find((s) => s.id === selectedSession)
    : null;

  // Filter logs based on active tab and search query
  const getFilteredLogs = () => {
    if (!currentSession) return [];

    return currentSession.logs.filter((log) => {
      const matchesType =
        activeTab === "all" ||
        log.type.toLowerCase() === activeTab.toLowerCase();
      const matchesSearch =
        searchQuery === "" ||
        log.notes?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (typeof log.value === "string" &&
          log.value.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDate =
        !selectedDate ||
        format(log.timestamp, "yyyy-MM-dd") ===
          format(selectedDate, "yyyy-MM-dd");

      return matchesType && matchesSearch && matchesDate;
    });
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 text-white p-4 flex flex-col relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-ghost-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-paranormal-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="relative z-10">
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-ghost-400 via-paranormal-400 to-ghost-400 bg-clip-text text-transparent">
          Session Logs
        </h1>

        {/* Session Selection */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">
            Select Investigation Session
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sessionsData.map((session) => (
              <Card
                key={session.id}
                className={`cursor-pointer glass-effect border-ghost-700/50 hover:border-ghost-500/50 hover:glow-effect transition-all duration-300 ${selectedSession === session.id ? "border-ghost-500 glow-effect" : ""}`}
                onClick={() => setSelectedSession(session.id)}
              >
                <CardHeader>
                  <CardTitle className="text-white">{session.name}</CardTitle>
                  <CardDescription className="text-gray-400">
                    {format(session.date, "PPP")} • {session.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-300">
                    {session.logs.length} log entries
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {currentSession && (
          <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
              <h2 className="text-xl font-bold">{currentSession.name}</h2>

              {/* Search and Filter Controls */}
              <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-gray-800 border-gray-700 text-white"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate
                        ? format(selectedDate, "PPP")
                        : "Filter by date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-gray-800 border-gray-700">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      initialFocus
                      className="bg-gray-800 text-white"
                    />
                    {selectedDate && (
                      <div className="p-2 border-t border-gray-700 flex justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedDate(undefined)}
                        >
                          Clear
                        </Button>
                      </div>
                    )}
                  </PopoverContent>
                </Popover>

                <Button
                  variant="outline"
                  className="bg-gray-800 border-gray-700 text-white"
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Advanced Filter
                </Button>

                <Button
                  variant="outline"
                  className="bg-gray-800 border-gray-700 text-white"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>

            {/* Tabs for different log types */}
            <Tabs
              defaultValue="all"
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="bg-gray-800 border-gray-700 mb-4">
                <TabsTrigger value="all">All Logs</TabsTrigger>
                <TabsTrigger value="evp">EVP</TabsTrigger>
                <TabsTrigger value="emf">EMF</TabsTrigger>
                <TabsTrigger value="photo">Photos</TabsTrigger>
                <TabsTrigger value="video">Videos</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-0">
                <LogsTable logs={getFilteredLogs()} />
              </TabsContent>

              <TabsContent value="evp" className="mt-0">
                <LogsTable logs={getFilteredLogs()} />
              </TabsContent>

              <TabsContent value="emf" className="mt-0">
                <LogsTable logs={getFilteredLogs()} />
              </TabsContent>

              <TabsContent value="photo" className="mt-0">
                <LogsTable logs={getFilteredLogs()} />
              </TabsContent>

              <TabsContent value="video" className="mt-0">
                <LogsTable logs={getFilteredLogs()} />
              </TabsContent>
            </Tabs>
          </>
        )}

        {!selectedSession && (
          <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
            <p className="text-lg">Select a session to view logs</p>
          </div>
        )}
      </div>
    </div>
  );
};

interface LogsTableProps {
  logs: LogEntry[];
}

const LogsTable = ({ logs }: LogsTableProps) => {
  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <p className="text-lg">No logs found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-gray-700 overflow-hidden">
      <Table>
        <TableHeader className="bg-gray-800">
          <TableRow>
            <TableHead className="text-white">Time</TableHead>
            <TableHead className="text-white">Type</TableHead>
            <TableHead className="text-white">Value/Details</TableHead>
            <TableHead className="text-white">Notes</TableHead>
            <TableHead className="text-white">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="bg-gray-900">
          {logs.map((log) => (
            <TableRow
              key={log.id}
              className="border-gray-800 hover:bg-gray-800"
            >
              <TableCell className="text-gray-300">
                {format(log.timestamp, "HH:mm:ss")}
              </TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    log.type === "EVP"
                      ? "bg-blue-900 text-blue-200"
                      : log.type === "EMF"
                        ? "bg-green-900 text-green-200"
                        : log.type === "Photo"
                          ? "bg-amber-900 text-amber-200"
                          : "bg-purple-900 text-purple-200"
                  }`}
                >
                  {log.type}
                </span>
              </TableCell>
              <TableCell className="text-gray-300">
                {log.thumbnailUrl ? (
                  <div className="relative h-12 w-16 rounded overflow-hidden">
                    <img
                      src={log.thumbnailUrl}
                      alt="Thumbnail"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  log.value || "—"
                )}
              </TableCell>
              <TableCell className="text-gray-300">
                {log.notes || "—"}
              </TableCell>
              <TableCell>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <span className="sr-only">View details</span>
                    <Search className="h-4 w-4" />
                  </Button>
                  {log.fileUrl && (
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <span className="sr-only">Download</span>
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default SessionLogs;
