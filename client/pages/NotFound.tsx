import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wrench, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2">
              <Wrench className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Downtown Mobile</h1>
              <p className="text-sm text-muted-foreground">Phone Repair Experts</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center px-4 py-16">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="text-6xl font-bold text-primary mb-4">404</div>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            Sorry, the page you're looking for doesn't exist. Let's get you back to booking your repair.
          </p>
          <Button asChild className="w-full" size="lg">
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Back to Booking
            </Link>
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;
