import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Users, Shield, BookOpen, Calendar, CreditCard } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: BookOpen,
      title: "Academic Management",
      description: "Comprehensive student records, attendance tracking, and grade management"
    },
    {
      icon: Calendar,
      title: "Scheduling & Events",
      description: "Automated timetables, exam scheduling, and event coordination"
    },
    {
      icon: CreditCard,
      title: "Financial Integration",
      description: "Fee management, payment processing, and financial reporting"
    },
    {
      icon: Users,
      title: "Multi-Role Access",
      description: "Dedicated portals for students, faculty, and administrators"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card shadow-card border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">iCampus</h1>
            </div>
            <p className="text-sm text-muted-foreground">Professional College ERP System</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Streamline Your College Operations
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            A comprehensive ERP solution designed for educational institutions. 
            Manage admissions, academics, finances, and administration from one unified platform.
          </p>
          
          {/* Login Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="shadow-medium hover:shadow-soft transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Student Portal</CardTitle>
                <CardDescription>
                  Access grades, attendance, fee payment, and hostel booking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full bg-gradient-primary hover:opacity-90"
                  onClick={() => navigate("/student/login")}
                >
                  Student Login
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-soft transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Faculty Portal</CardTitle>
                <CardDescription>
                  Manage attendance, grades, and generate comprehensive reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full bg-gradient-primary hover:opacity-90"
                  onClick={() => navigate("/faculty/login")}
                >
                  Faculty Login
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-soft transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Admin Portal</CardTitle>
                <CardDescription>
                  Complete system oversight, analytics, and management control
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full bg-gradient-primary hover:opacity-90"
                  onClick={() => navigate("/admin/login")}
                >
                  Admin Login
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Why Choose EduManage Pro?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary py-8 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            © 2024 EduManage Pro. Professional ERP Solutions for Educational Excellence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;