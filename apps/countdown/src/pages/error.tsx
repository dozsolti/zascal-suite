import { useCountdownStore } from "@/data/useCountdownStore";
import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router";
import { Button, EmptyState, PageLayout } from "zascal-suite-ui";
import { QuestionMarkIcon } from "zascal-suite-ui/icons";

export default function ErrorPage() {
  const { clearCountdowns } = useCountdownStore();
  let error = useRouteError();
  const renderContent = () => {
    if (isRouteErrorResponse(error)) {
      return (
        <>
          <h1>
            {error.status} {error.statusText}
          </h1>
          <p>{error.data}</p>
        </>
      );
    } else if (error instanceof Error) {
      return (
        <div>
          <h1>Error</h1>
          <p>{error.message}</p>
          <p>The stack trace is:</p>
          <pre>{error.stack}</pre>
        </div>
      );
    } else {
      return <h1>Unknown Error</h1>;
    }
  };
  const navigate = useNavigate();
  return (
    <PageLayout title="Oh no!" onBack={() => navigate("/")} centerContent>
      <EmptyState
        icon={<QuestionMarkIcon />}
        withIndicatorBackground
        title="How did we get here?"
      >
        <EmptyState.Actions>
          <div className="flex flex-col gap-4">
            {renderContent()}
            <Button variant="default" onClick={() => navigate("/")}>
              Go Home
            </Button>
            <Button
              variant="default"
              onClick={() => {
                if (confirm("Are you sure you want to clear all data?")) {
                  clearCountdowns();
                }
              }}
            >
              Clear data
            </Button>
          </div>
        </EmptyState.Actions>
      </EmptyState>
    </PageLayout>
  );
}
