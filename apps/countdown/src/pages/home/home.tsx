import { PageLayoutTabs } from "zascal-suite-ui";
import { useCountupsTab } from "./tabs/countups/useCountupsTab";
import { useSettingsTab } from "./tabs/settings/useSettingsTab";

import { ClockCountdownIcon } from "zascal-suite-ui/icons";
import { useCountdownsTab } from "./tabs/countdown/useCountdownsTab";

export default function HomePage() {
  const tabs = [useCountdownsTab(), useCountupsTab(), useSettingsTab()];
  return (
    <PageLayoutTabs
      title="Countdown"
      icon={<ClockCountdownIcon size={32} />}
      tabs={tabs}
    />
  );
}
