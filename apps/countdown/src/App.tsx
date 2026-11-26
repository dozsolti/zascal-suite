import { useState } from "react";
import { Button, PageLayout, ZascalSuiteUIProvider } from "zascal-suite-ui";

function App() {
  const [count, setCount] = useState(0);
  return (
    <ZascalSuiteUIProvider>
      <PageLayout>
        <section>
          <h1 className="mb-2 font-bold text-lg">Get started</h1>

          <Button onClick={() => setCount((count) => count + 1)}>
            Count is {count}
          </Button>
        </section>
      </PageLayout>
    </ZascalSuiteUIProvider>
  );
}

export default App;
