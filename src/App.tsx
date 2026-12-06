import SiteShell from "@/components/SiteShell";
import Section from "@/components/Section";
import { sections } from "@/config/sections";

function App() {
  return (
    <SiteShell>
      {sections.map(({ id, label, Component }) => (
        <Section key={id} id={id} label={label}>
          <Component />
        </Section>
      ))}
    </SiteShell>
  );
}

export default App;
