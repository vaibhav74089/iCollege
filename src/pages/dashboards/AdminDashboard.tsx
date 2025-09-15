import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { StatsCard } from "@/components/ui/stats-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartWrapper } from "@/components/ui/chart-wrapper";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { 
  Users, 
  DollarSign, 
  Building, 
  TrendingUp,
  Download,
  RefreshCw,
  Eye,
  Receipt
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const [hostelOccupancy, setHostelOccupancy] = useState(142);
  const [showTransaction, setShowTransaction] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const { toast } = useToast();

  // Simulate live hostel booking updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHostelOccupancy(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newValue = prev + change;
        return Math.max(120, Math.min(150, newValue));
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const studentDatabase = [
    { id: "STU001", name: "John Doe", course: "B.Tech CSE", year: "3rd", fees: "Paid", hostel: "Block A" },
    { id: "STU002", name: "Jane Smith", course: "B.Tech ECE", year: "2nd", fees: "Pending", hostel: "Block B" },
    { id: "STU003", name: "Mike Johnson", course: "B.Tech ME", year: "4th", fees: "Paid", hostel: "Block A" },
    { id: "STU004", name: "Sarah Wilson", course: "B.Tech CSE", year: "1st", fees: "Paid", hostel: "Block C" },
    { id: "STU005", name: "David Brown", course: "B.Tech ECE", year: "3rd", fees: "Pending", hostel: "Block B" },
  ];

  const transactions = [
    { id: "TXN001", student: "John Doe", amount: 15000, type: "Fees", status: "Completed", date: "2024-01-15" },
    { id: "TXN002", student: "Jane Smith", amount: 5000, type: "Hostel", status: "Completed", date: "2024-01-14" },
    { id: "TXN003", student: "Mike Johnson", amount: 12000, type: "Fees", status: "Pending", date: "2024-01-13" },
    { id: "TXN004", student: "Sarah Wilson", amount: 8000, type: "Library", status: "Completed", date: "2024-01-12" },
    { id: "TXN005", student: "David Brown", amount: 15000, type: "Fees", status: "Failed", date: "2024-01-11" },
  ];

  const admissionData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'New Admissions',
        data: [45, 52, 38, 65, 48, 58],
        backgroundColor: 'hsl(var(--primary) / 0.7)',
        borderColor: 'hsl(var(--primary))',
        borderWidth: 2,
      },
    ],
  };

  const feeCollectionData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Fee Collection (₹ Lakhs)',
        data: [45, 48, 52, 47, 54, 58],
        borderColor: 'hsl(var(--primary))',
        backgroundColor: 'hsl(var(--primary) / 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const departmentData = {
    labels: ['CSE', 'ECE', 'ME', 'CE', 'EE'],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          'hsl(var(--primary))',
          'hsl(var(--primary-light))',
          'hsl(220 70% 60%)',
          'hsl(260 70% 60%)',
          'hsl(300 70% 60%)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  const handleTransactionView = (transaction: any) => {
    setSelectedTransaction(transaction);
    setShowTransaction(true);
  };

  const generateReceipt = () => {
    toast({
      title: "Receipt Generated",
      description: "Transaction receipt has been generated successfully"
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Admin Dashboard" userRole="admin" userName="Administrator" />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Students"
            value="1,245"
            change={{ value: "+12% from last year", trend: "up" }}
            icon={Users}
          />
          <StatsCard
            title="Revenue (This Month)"
            value="₹24.5L"
            change={{ value: "+8.2% from last month", trend: "up" }}
            icon={DollarSign}
          />
          <StatsCard
            title="Hostel Occupancy"
            value={`${hostelOccupancy}/150`}
            change={{ value: "Live tracking", trend: "neutral" }}
            icon={Building}
          />
          <StatsCard
            title="Academic Performance"
            value="87.2%"
            change={{ value: "+2.1% improvement", trend: "up" }}
            icon={TrendingUp}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ChartWrapper title="Monthly Admissions">
            <div className="h-64">
              <Bar data={admissionData} options={chartOptions} />
            </div>
          </ChartWrapper>

          <ChartWrapper title="Fee Collection Trend">
            <div className="h-64">
              <Line data={feeCollectionData} options={chartOptions} />
            </div>
          </ChartWrapper>

          <ChartWrapper title="Department Distribution">
            <div className="h-64">
              <Pie data={departmentData} options={pieOptions} />
            </div>
          </ChartWrapper>
        </div>

        {/* Student Database */}
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Unified Student Database</CardTitle>
                <CardDescription>Complete overview of all registered students</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Fee Status</TableHead>
                  <TableHead>Hostel</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentDatabase.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.course}</TableCell>
                    <TableCell>{student.year}</TableCell>
                    <TableCell>
                      <Badge variant={student.fees === "Paid" ? "default" : "destructive"}>
                        {student.fees}
                      </Badge>
                    </TableCell>
                    <TableCell>{student.hostel}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Financial Transactions */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Financial Transactions Summary</CardTitle>
            <CardDescription>Real-time transaction monitoring and receipt management</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">{transaction.id}</TableCell>
                    <TableCell>{transaction.student}</TableCell>
                    <TableCell>₹{transaction.amount.toLocaleString()}</TableCell>
                    <TableCell>{transaction.type}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          transaction.status === "Completed" ? "default" : 
                          transaction.status === "Pending" ? "secondary" : 
                          "destructive"
                        }
                      >
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{transaction.date}</TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleTransactionView(transaction)}
                      >
                        <Receipt className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Live Hostel Occupancy Dashboard */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Live Hostel Occupancy Dashboard</CardTitle>
            <CardDescription>Real-time hostel booking and occupancy tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-primary">{hostelOccupancy}/150</h3>
                  <p className="text-muted-foreground">Total Occupancy</p>
                </div>
                <div className="w-full bg-secondary rounded-full h-4">
                  <div 
                    className="bg-primary h-4 rounded-full transition-all duration-1000"
                    style={{ width: `${(hostelOccupancy / 150) * 100}%` }}
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  {Math.round((hostelOccupancy / 150) * 100)}% Occupied
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Block A:</span>
                  <span className="font-medium">48/50</span>
                </div>
                <div className="flex justify-between">
                  <span>Block B:</span>
                  <span className="font-medium">45/50</span>
                </div>
                <div className="flex justify-between">
                  <span>Block C:</span>
                  <span className="font-medium">{hostelOccupancy - 93}/50</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Data
                </Button>
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Last updated: {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction Receipt Modal */}
      <Dialog open={showTransaction} onOpenChange={setShowTransaction}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Receipt className="h-5 w-5 mr-2" />
              Transaction Details
            </DialogTitle>
            <DialogDescription>
              Detailed transaction information and receipt
            </DialogDescription>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted/50">
                <div className="flex justify-between mb-2">
                  <span>Transaction ID:</span>
                  <span className="font-mono">{selectedTransaction.id}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Student:</span>
                  <span className="font-medium">{selectedTransaction.student}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Amount:</span>
                  <span className="font-medium">₹{selectedTransaction.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Type:</span>
                  <span>{selectedTransaction.type}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Status:</span>
                  <Badge variant={selectedTransaction.status === "Completed" ? "default" : "secondary"}>
                    {selectedTransaction.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>{selectedTransaction.date}</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button className="flex-1" onClick={generateReceipt}>
                  Generate Receipt
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => setShowTransaction(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;