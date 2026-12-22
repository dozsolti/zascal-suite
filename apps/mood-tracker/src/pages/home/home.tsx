import { PageLayout } from "zascal-suite-ui";
import { useHomeTab } from "./tabs/homeTab/useHomeTab";

export default function HomePage() {
  const { actions, component } = useHomeTab();

  return (
    <PageLayout title="" actions={actions}>
      {component}
    </PageLayout>
  );
}
