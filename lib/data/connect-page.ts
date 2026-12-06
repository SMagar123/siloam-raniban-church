import { serviceInfo } from "@/lib/data/service-info"

export const connectPageInfo = {
  hero: {
    tag: "Get in Touch",
    title: "We'd Love to Hear From You",
    description:
      "Whether you have a question, need prayer, or just want to say hello, our team is here for you.",
  },
  contactInfo: {
    address: serviceInfo.location.address,
    mapLink: serviceInfo.location.directionsUrl,
  },
  formSubjects: [
    "General Question",
    "Prayer Request",
    "Plan a Visit",
    "Volunteer / Serve",
    "Pastoral Care",
  ],
}
