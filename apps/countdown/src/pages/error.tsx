import { useNavigate } from "react-router";
import { Button, EmptyState, PageLayout } from "zascal-suite-ui";
import { QuestionMarkIcon } from "zascal-suite-ui/icons";

export default function ErrorPage() {
  const navigate = useNavigate();
  return (
    <PageLayout title="Oh no!" onBack={() => navigate("/")} centerContent>
      <EmptyState
        icon={<QuestionMarkIcon />}
        withIndicatorBackground
        title="How did we get here?"
        description="Something went wrong."
      >
        <EmptyState.Actions>
          <Button variant="default" onClick={() => navigate("/")}>
            Go Home
          </Button>
        </EmptyState.Actions>
      </EmptyState>
    </PageLayout>
  );
}
