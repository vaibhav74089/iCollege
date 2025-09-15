import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { StatsCard } from "@/components/ui/stats-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  CalendarCheck, 
  GraduationCap, 
  CreditCard, 
  Home, 
  Bell,
  Receipt,
  BookOpen,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StudentDashboard = () => {
  const [showReceipt, setShowReceipt] = useState(false);
  const [hostelBookings, setHostelBookings] = useState(15);
  const { toast } = useToast();

  const handleFeePayment = () => {
    setShowReceipt(true);
    toast({
      title: "Payment Successful",
      description: "Your fee payment has been processed successfully"
    });
  };

  const handleHostelBooking = () => {
    setHostelBookings(prev => prev + 1);
    toast({
      title: "Hostel Booked",
      description: "Your hostel room has been successfully booked"
    });
  };

  const attendanceData = [
    { subject: "Mathematics", present: 18, total: 20, percentage: 90 },
    { subject: "Physics", present: 16, total: 20, percentage: 80 },
    { subject: "Chemistry", present: 19, total: 20, percentage: 95 },
    { subject: "Computer Science", present: 17, total: 20, percentage: 85 },
  ];

  const marksData = [
    { subject: "Mathematics", midterm: 85, final: 92, total: 88.5 },
    { subject: "Physics", midterm: 78, final: 85, total: 81.5 },
    { subject: "Chemistry", midterm: 92, final: 95, total: 93.5 },
    { subject: "Computer Science", midterm: 88, final: 90, total: 89 },
  ];

  const notifications = [
    { id: 1, message: "Mid-term exam results published", time: "2 hours ago", type: "academic" },
    { id: 2, message: "Fee payment due in 3 days", time: "1 day ago", type: "financial" },
    { id: 3, message: "Hostel maintenance scheduled", time: "3 days ago", type: "hostel" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Student Dashboard" userRole="student" userName="John Doe" />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Overall Attendance"
            value="87.5%"
            change={{ value: "+2.1% from last month", trend: "up" }}
            icon={CalendarCheck}
          />
          <StatsCard
            title="Current CGPA"
            value="8.4"
            change={{ value: "+0.2 from last semester", trend: "up" }}
            icon={GraduationCap}
          />
          <StatsCard
            title="Pending Fees"
            value="₹15,000"
            change={{ value: "Due in 3 days", trend: "down" }}
            icon={CreditCard}
          />
          <StatsCard
            title="Hostel Occupancy"
            value={`${hostelBookings}/50`}
            change={{ value: "2 rooms available", trend: "neutral" }}
            icon={Home}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Information */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Student ID:</span>
                <span className="font-medium">STU001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Course:</span>
                <span className="font-medium">B.Tech CSE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Semester:</span>
                <span className="font-medium">6th</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Year:</span>
                <span className="font-medium">2024-25</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Hostel:</span>
                <span className="font-medium">Block A, Room 201</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={handleFeePayment}
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Pay Fees
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={handleHostelBooking}
              >
                <Home className="h-4 w-4 mr-2" />
                Book Hostel
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <BookOpen className="h-4 w-4 mr-2" />
                Library Access
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Receipt className="h-4 w-4 mr-2" />
                Download Certificates
              </Button>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Recent Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className="border-l-4 border-primary pl-3 py-2">
                  <p className="text-sm font-medium">{notification.message}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {notification.time}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {notification.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Attendance Tracking */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Attendance Tracking</CardTitle>
            <CardDescription>Subject-wise attendance overview</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Present</TableHead>
                  <TableHead>Total Classes</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceData.map((subject) => (
                  <TableRow key={subject.subject}>
                    <TableCell className="font-medium">{subject.subject}</TableCell>
                    <TableCell>{subject.present}</TableCell>
                    <TableCell>{subject.total}</TableCell>
                    <TableCell>{subject.percentage}%</TableCell>
                    <TableCell>
                      <Badge 
                        variant={subject.percentage >= 85 ? "default" : subject.percentage >= 75 ? "secondary" : "destructive"}
                      >
                        {subject.percentage >= 85 ? "Good" : subject.percentage >= 75 ? "Average" : "Poor"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Examination Records */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Examination Records</CardTitle>
            <CardDescription>Latest examination marks and performance</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Mid-term</TableHead>
                  <TableHead>Final Exam</TableHead>
                  <TableHead>Overall</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {marksData.map((subject) => (
                  <TableRow key={subject.subject}>
                    <TableCell className="font-medium">{subject.subject}</TableCell>
                    <TableCell>{subject.midterm}</TableCell>
                    <TableCell>{subject.final}</TableCell>
                    <TableCell>{subject.total}</TableCell>
                    <TableCell>
                      <Badge variant="default">
                        {subject.total >= 90 ? "A+" : subject.total >= 80 ? "A" : subject.total >= 70 ? "B" : "C"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Fee Payment Receipt Modal */}
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Receipt className="h-5 w-5 mr-2" />
              Payment Receipt
            </DialogTitle>
            <DialogDescription>
              Transaction completed successfully
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border rounded-lg p-4 bg-muted/50">
              <div className="flex justify-between mb-2">
                <span>Transaction ID:</span>
                <span className="font-mono">TXN{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Amount:</span>
                <span className="font-medium">₹15,000</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Payment Method:</span>
                <span>Online Banking</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
            </div>
            <Button className="w-full" onClick={() => setShowReceipt(false)}>
              Download Receipt
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentDashboard;