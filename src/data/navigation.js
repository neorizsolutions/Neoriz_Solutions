import { industriesData } from "./industriesData";
import { servicesData } from "./portfolioData";

export const navigationGroups = [
  {
    id: "services",
    label: "Capabilities",
    title: "Enterprise Capabilities",
    description: "Explore how our teams design, build and operate software, from customer apps to internal systems.",
    action: "Explore All Capabilities",
    items: servicesData.map(({ slug, name, summary }) => ({ to: `/#service-${slug}`, name, summary }))
  },
  {
    id: "industries",
    label: "Industries",
    title: "Industry Solutions",
    description: "See how software can connect teams, customers and day-to-day operations across eight industries.",
    action: "Explore All Industries",
    items: industriesData.map(({ slug, name, summary }) => ({ to: `/#industry-${slug}`, name, summary }))
  }
];
