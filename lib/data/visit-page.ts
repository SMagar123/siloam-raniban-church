import { serviceInfo } from "@/lib/data/service-info"

export const visitPageInfo = {
  hero: {
    tag: "Plan Your Visit",
    title: "We Can't Wait to Meet You",
    description:
      "Whether you're exploring faith for the first time or looking for a church home, you are welcome here. Here is everything you need to know for your first visit.",
  },
  quickFacts: [
    { icon: "clock", label: "Main gathering", value: "Saturday, 10:30 AM" },
    { icon: "globe", label: "Worship language", value: "Nepali" },
    { icon: "map", label: "Location", value: "Raniban, Kathmandu" },
    { icon: "users", label: "Welcome", value: "Everyone is welcome" },
  ],
  schedule: {
    title: "Service Times & Location",
    description: serviceInfo.schedule.description,
    times: serviceInfo.schedule.times.flatMap(({ day, times }) =>
      times.map(({ time, type }) => ({ day, time, type }))
    ),
    location: serviceInfo.location,
  },
  expectations: {
    title: "What to Expect",
    description:
      "No pressure, no awkward introductions. Just a warm welcome and a meaningful service.",
    items: [
      {
        title: "Worship Style",
        description: "A blend of modern worship songs and traditional hymns.",
        icon: "music",
      },
      {
        title: "Message",
        description:
          "Practical, Bible-based teaching relevant to everyday life.",
        icon: "book",
      },
      {
        title: "Languages",
        description: `${serviceInfo.languages.list.join(", ")} is used in worship. ${serviceInfo.languages.note}`,
        icon: "globe",
      },
      {
        title: "Atmosphere",
        description: "Relaxed and authentic. Come dressed comfortably.",
        icon: "smile",
      },
    ],
  },
  families: {
    title: "For Families & Kids",
    description:
      "Families are welcome at our weekly gatherings. Contact us before your visit if you would like to ask about arrangements for children.",
    items: [
      {
        title: "Children are welcome",
        description:
          "Please contact the church if you have questions about bringing children to a gathering.",
        icon: "baby",
      },
    ],
  },
  accessibility: {
    title: serviceInfo.accessibility.title,
    items: serviceInfo.accessibility.items,
  },
  contact: {
    title: "Have Questions?",
    description:
      "Send us a message and our team will help you plan your visit.",
  },
  form: {
    title: "Request a Welcome",
    description:
      "Let us know you're coming! We'll have someone ready to meet you, answer your questions, and help you find your way.",
    buttonText: "Send Request",
  },
}
