import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { StatsCard } from "@/components/ui/stats-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ChartWrapper } from "@/components/ui/chart-wrapper";
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  FileText,
  Upload,
  Edit,
  BarChart3,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const FacultyDashboard = () => {
  const [selectedClass, setSelectedClass] = useState("CSE-6A");
  const [attendanceMode, setAttendanceMode] = useState("mark");
  const { toast } = useToast();

  const handleAttendanceSubmit = () => {
    toast({
      title: "Attendance Recorded",
      description: "Attendance has been successfully updated for " + selectedClass
    });
  };

  const handleMarksSubmit = () => {
    toast({
      title: "Marks Updated",
      description: "Examination marks have been successfully recorded"
    });
  };

  const classStats = [
    { class: "CSE-6A", students: 45, avgAttendance: "87%", avgMarks: "82.5" },
    { class: "CSE-6B", students: 42, avgAttendance: "84%", avgMarks: "79.8" },
    { class: "CSE-4A", students: 48, avgAttendance: "91%", avgMarks: "85.2" },
  ];

  const studentList = [
    { id: "STU001", name: "John Doe", attendance: 90, lastExam: 85 },
    { id: "STU002", name: "Jane Smith", attendance: 88, lastExam: 92 },
    { id: "STU003", name: "Mike Johnson", attendance: 76, lastExam: 78 },
    { id: "STU004", name: "Sarah Wilson", attendance: 94, lastExam: 88 },
    { id: "STU005", name: "David Brown", attendance: 82, lastExam: 91 },
  ];

  const hostelUsage = [
    { block: "Block A", occupied: 45, total: 50, percentage: 90 },
    { block: "Block B", occupied: 38, total: 50, percentage: 76 },
    { block: "Block C", occupied: 42, total: 50, percentage: 84 },
  ];

  const libraryStats = [
    { department: "CSE", books: 125, digital: 89, active: 78 },
    { department: "ECE", books: 98, digital: 67, active: 65 },
    { department: "ME", books: 87, digital: 45, active: 52 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Faculty Dashboard" userRole="faculty" userName="Dr. Smith" />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Students"
            value="135"
            change={{ value: "+5 new admissions", trend: "up" }}
            icon={Users}
          />
          <StatsCard
            title="Classes Today"
            value="6"
            change={{ value: "2 upcoming", trend: "neutral" }}
            icon={BookOpen}
          />
          <StatsCard
            title="Avg Attendance"
            value="87.3%"
            change={{ value: "+1.2% this week", trend: "up" }}
            icon={TrendingUp}
          />
          <StatsCard
            title="Reports Pending"
            value="3"
            change={{ value: "Due tomorrow", trend: "down" }}
            icon={FileText}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attendance Management */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2" />
                Attendance Management
              </CardTitle>
              <CardDescription>Mark or update student attendance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select Class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CSE-6A">CSE 6th A</SelectItem>
                    <SelectItem value="CSE-6B">CSE 6th B</SelectItem>
                    <SelectItem value="CSE-4A">CSE 4th A</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={attendanceMode} onValueChange={setAttendanceMode}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mark">Mark Attendance</SelectItem>
                    <SelectItem value="view">View Attendance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm">All Present</Button>
                <Button variant="outline" size="sm">Import CSV</Button>
                <Button variant="outline" size="sm">Generate QR</Button>
              </div>
              <Button className="w-full" onClick={handleAttendanceSubmit}>
                Submit Attendance
              </Button>
            </CardContent>
          </Card>

          {/* Marks Entry */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Edit className="h-5 w-5 mr-2" />
                Marks Entry
              </CardTitle>
              <CardDescription>Enter or update examination marks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Examination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="midterm">Mid-term Exam</SelectItem>
                    <SelectItem value="final">Final Exam</SelectItem>
                    <SelectItem value="assignment">Assignment</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="cs">Computer Science</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Max Marks" type="number" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">Bulk Upload</Button>
                <Button variant="outline" size="sm">Templates</Button>
              </div>
              <Button className="w-full" onClick={handleMarksSubmit}>
                Update Marks
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Class Performance Overview */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Class Performance Overview</CardTitle>
            <CardDescription>Summary of all classes under your supervision</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Avg Attendance</TableHead>
                  <TableHead>Avg Marks</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classStats.map((classData) => (
                  <TableRow key={classData.class}>
                    <TableCell className="font-medium">{classData.class}</TableCell>
                    <TableCell>{classData.students}</TableCell>
                    <TableCell>{classData.avgAttendance}</TableCell>
                    <TableCell>{classData.avgMarks}</TableCell>
                    <TableCell>
                      <Badge variant={parseFloat(classData.avgAttendance) >= 85 ? "default" : "secondary"}>
                        {parseFloat(classData.avgAttendance) >= 85 ? "Good" : "Needs Attention"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <BarChart3 className="h-4 w-4 mr-1" />
                        Report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hostel Usage Tracking */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Hostel Usage Tracking</CardTitle>
              <CardDescription>Current hostel occupancy status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hostelUsage.map((hostel) => (
                  <div key={hostel.block} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{hostel.block}</span>
                      <span className="text-sm text-muted-foreground">
                        {hostel.occupied}/{hostel.total}
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${hostel.percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{hostel.percentage}% occupied</span>
                      <span>{hostel.total - hostel.occupied} available</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Library Usage Statistics */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Library Usage Statistics</CardTitle>
              <CardDescription>Department-wise library resource usage</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Books</TableHead>
                    <TableHead>Digital</TableHead>
                    <TableHead>Active Users</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {libraryStats.map((dept) => (
                    <TableRow key={dept.department}>
                      <TableCell className="font-medium">{dept.department}</TableCell>
                      <TableCell>{dept.books}</TableCell>
                      <TableCell>{dept.digital}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span>{dept.active}</span>
                          <Badge variant="outline" className="text-xs">
                            Active
                          </Badge>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Recent Student Activities */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Recent Student Activities</CardTitle>
            <CardDescription>Latest student performance and activities</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Attendance %</TableHead>
                  <TableHead>Last Exam Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Activity</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentList.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.attendance}%</TableCell>
                    <TableCell>{student.lastExam}</TableCell>
                    <TableCell>
                      <Badge variant={student.attendance >= 85 ? "default" : "secondary"}>
                        {student.attendance >= 85 ? "Good" : "At Risk"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        2 hours ago
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FacultyDashboard;