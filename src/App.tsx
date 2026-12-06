import SiteShell from "@/components/SiteShell";
import Section from "@/components/Section";
import { sections } from "@/config/sections";

function App() {
  return (
    <SiteShell>
      {sections.map(({ id, label, Component, ownHeading }) => (
        <Section key={id} id={id} label={label} ownHeading={ownHeading}>
          <Component />
        </Section>
      ))}
    </SiteShell>
  );
}

export default App;
