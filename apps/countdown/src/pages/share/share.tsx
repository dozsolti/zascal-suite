import CountdownCard from "@/components/countdown-card";
import { countdownModel } from "@/data/countdown.model";
import { useParams, useNavigate } from "react-router";
import { PageLayout, useInterval } from "zascal-suite-ui";
import { useState } from "react";

export function SharePage() {
  const { data } = useParams();
  const navigation = useNavigate();
  const [countdown, setCountdown] = useState(
    data ? countdownModel.parse.url.from(data) : null,
  );
  useInterval(
    () => {
      setCountdown(data ? countdownModel.parse.url.from(data) : null);
    },
    1000,
    {
      autoInvoke: !!data,
    },
  );

  return (
    <PageLayout
      title={`Countdown`}
      onBack={() => navigation("/")}
      centerContent
    >
      {!data || !countdown ? (
        <div>Shared link is invalid.</div>
      ) : (
        <CountdownCard c={countdown} isMenuPreview />
      )}
    </PageLayout>
  );
}
