import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, EmptyState } from "../../components/common";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg px-6 py-16">
      <EmptyState
        icon={<Compass className="h-5 w-5" />}
        title="Page not found"
        description="The workspace route you opened does not exist or has moved."
        action={
          <Link to="/app-library">
            <Button variant="primary">Return to App Library</Button>
          </Link>
        }
      />
    </div>
  );
}
